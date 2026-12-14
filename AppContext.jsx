import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { CANTEEN_DATA, DAYS_OF_WEEK } from '../data/mockData';
import { soundEngine } from '../utils/soundEngine';

const DAY_INDEX_MAP = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const TODAY_KEY = DAY_INDEX_MAP[new Date().getDay()];

export function getSystemTimeStr() {
  const now = new Date();
  return [
    String(now.getHours()).padStart(2, '0'),
    String(now.getMinutes()).padStart(2, '0'),
    String(now.getSeconds()).padStart(2, '0')
  ].join(':');
}

export function formatTime12h(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return timeStr;
  const [hRaw, mRaw] = timeStr.split(':').map(Number);
  const period = hRaw >= 12 ? 'PM' : 'AM';
  const h12 = hRaw % 12 === 0 ? 12 : hRaw % 12;
  return `${String(h12).padStart(2, '0')}:${String(mRaw).padStart(2, '0')} ${period}`;
}

export function getFormattedTodayDate() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

const AppContext = createContext(null);

const createDefaultDayState = (val) => {
  const obj = {};
  DAYS_OF_WEEK.forEach(d => {
    obj[d] = typeof val === 'function' ? val(d) : { ...val };
  });
  return obj;
};

const createDefaultRoleState = (studentDefaults, facultyDefaults) => ({
  student: createDefaultDayState(studentDefaults),
  faculty: createDefaultDayState(facultyDefaults)
});

export function AppProvider({ children }) {
  // 0. Auth & Splash Flow State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('canteeniq_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('canteeniq_sound');
    return saved === null ? true : saved === 'true';
  });

  // 1. Role State: 'student' | 'faculty' | 'admin'
  const [role, setRole] = useState(() => {
    return localStorage.getItem('canteeniq_role') || 'student';
  });

  // 2. Active Weekly Menu Day ('Mon' .. 'Sun') — defaults to real Today
  const [selectedDay, setSelectedDay] = useState(() => {
    return localStorage.getItem('canteeniq_day') || TODAY_KEY;
  });

  // 2b. Dashboard Navigation & Search State
  const [activeNav, setActiveNav] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // 3. Live System Clock vs Simulated Demo Time State
  const [isSimulatedTime, setIsSimulatedTime] = useState(() => {
    return localStorage.getItem('canteeniq_sim_mode') === 'true';
  });
  const [currentTimeStr, setCurrentTimeStr] = useState(() => {
    if (localStorage.getItem('canteeniq_sim_mode') === 'true') {
      return localStorage.getItem('canteeniq_time') || '08:45:00';
    }
    return getSystemTimeStr();
  });
  const [isClockRunning, setIsClockRunning] = useState(true);

  // 4. Student & Faculty Attendance / RSVP State (per Role & Day of Week)
  const [rsvpsByRole, setRsvpsByRole] = useState(() => {
    const saved = localStorage.getItem('canteeniq_rsvps_v3');
    return saved
      ? JSON.parse(saved)
      : createDefaultRoleState(
          { breakfast: false, lunch: true, snacks: true, dinner: true },
          { breakfast: false, lunch: true, snacks: true, dinner: false }
        );
  });

  const [dietaryByRole, setDietaryByRole] = useState(() => {
    const saved = localStorage.getItem('canteeniq_dietary_v3');
    return saved
      ? JSON.parse(saved)
      : createDefaultRoleState(
          (day) => ({
            breakfast: CANTEEN_DATA.weeklyMenu[day].breakfast.dietaryOptions[0],
            lunch: CANTEEN_DATA.weeklyMenu[day].lunch.dietaryOptions[0],
            snacks: CANTEEN_DATA.weeklyMenu[day].snacks.dietaryOptions[0],
            dinner: CANTEEN_DATA.weeklyMenu[day].dinner.dietaryOptions[0]
          }),
          (day) => ({
            breakfast: CANTEEN_DATA.weeklyMenu[day].breakfast.dietaryOptions[0],
            lunch: CANTEEN_DATA.weeklyMenu[day].lunch.dietaryOptions[0],
            snacks: CANTEEN_DATA.weeklyMenu[day].snacks.dietaryOptions[0],
            dinner: CANTEEN_DATA.weeklyMenu[day].dinner.dietaryOptions[0]
          })
        );
  });

  const [lockedByRole, setLockedByRole] = useState(() => {
    const saved = localStorage.getItem('canteeniq_locked_v3');
    return saved
      ? JSON.parse(saved)
      : createDefaultRoleState(
          { breakfast: false, lunch: false, snacks: false, dinner: false },
          { breakfast: false, lunch: false, snacks: false, dinner: false }
        );
  });

  const [passesByRole, setPassesByRole] = useState(() => {
    const saved = localStorage.getItem('canteeniq_passes_v3');
    return saved
      ? JSON.parse(saved)
      : createDefaultRoleState({}, {});
  });

  // 5. Canteen Admin Management State
  const [bufferMarginPercent, setBufferMarginPercent] = useState(() => {
    const saved = localStorage.getItem('canteeniq_buffer');
    return saved ? Number(saved) : 4;
  });

  const [selectedAdminMeal, setSelectedAdminMeal] = useState('lunch');

  // 6. Personal Impact Counter
  const [personalStats, setPersonalStats] = useState(() => {
    const saved = localStorage.getItem('canteeniq_personal_stats');
    return saved
      ? JSON.parse(saved)
      : {
          mealsPrevented: 12,
          wastePreventedKg: 2.8,
          streakDays: 7,
          co2SavedKg: 7.0
        };
  });

  // Sync sound engine
  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    localStorage.setItem('canteeniq_sound', String(soundEnabled));
  }, [soundEnabled]);

  const toggleSound = () => setSoundEnabled(prev => !prev);

  // Persist user & state updates to LocalStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('canteeniq_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('canteeniq_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('canteeniq_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('canteeniq_day', selectedDay);
  }, [selectedDay]);

  useEffect(() => {
    localStorage.setItem('canteeniq_sim_mode', String(isSimulatedTime));
    if (isSimulatedTime) {
      localStorage.setItem('canteeniq_time', currentTimeStr);
    } else {
      localStorage.removeItem('canteeniq_time');
    }
  }, [isSimulatedTime, currentTimeStr]);

  useEffect(() => {
    localStorage.setItem('canteeniq_rsvps_v3', JSON.stringify(rsvpsByRole));
  }, [rsvpsByRole]);

  useEffect(() => {
    localStorage.setItem('canteeniq_dietary_v3', JSON.stringify(dietaryByRole));
  }, [dietaryByRole]);

  useEffect(() => {
    localStorage.setItem('canteeniq_locked_v3', JSON.stringify(lockedByRole));
  }, [lockedByRole]);

  useEffect(() => {
    localStorage.setItem('canteeniq_passes_v3', JSON.stringify(passesByRole));
  }, [passesByRole]);

  useEffect(() => {
    localStorage.setItem('canteeniq_buffer', bufferMarginPercent.toString());
  }, [bufferMarginPercent]);

  useEffect(() => {
    localStorage.setItem('canteeniq_personal_stats', JSON.stringify(personalStats));
  }, [personalStats]);

  // Clock progression ticker (syncs to real OS time when not in Simulator mode)
  useEffect(() => {
    if (!isClockRunning) return;

    const interval = setInterval(() => {
      if (!isSimulatedTime) {
        setCurrentTimeStr(getSystemTimeStr());
        return;
      }

      setCurrentTimeStr(prev => {
        const parts = prev.split(':').map(Number);
        let h = parts[0] || 0;
        let m = parts[1] || 0;
        let s = (parts[2] || 0) + 1;

        if (s >= 60) { s = 0; m += 1; }
        if (m >= 60) { m = 0; h += 1; }
        if (h >= 24) { h = 0; }

        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isClockRunning, isSimulatedTime]);

  // Active diner key ('student' or 'faculty')
  const activeDinerRole = role === 'faculty' ? 'faculty' : 'student';

  // Active Day shortcuts for currently viewed diner role
  const rsvps = rsvpsByRole[activeDinerRole]?.[selectedDay] || { breakfast: false, lunch: true, snacks: true, dinner: true };
  const dietaryPrefs = dietaryByRole[activeDinerRole]?.[selectedDay] || { breakfast: 'Combo 1 & 2', lunch: 'Combo 1 (Regular)', snacks: 'Regular', dinner: 'Regular' };
  const lockedIn = lockedByRole[activeDinerRole]?.[selectedDay] || { breakfast: false, lunch: false, snacks: false, dinner: false };
  const mealPasses = passesByRole[activeDinerRole]?.[selectedDay] || {};

  // Active Day Menu Items Array
  const currentDayMenuList = useMemo(() => {
    const dayData = CANTEEN_DATA.weeklyMenu[selectedDay] || CANTEEN_DATA.weeklyMenu.Tue;
    return [dayData.breakfast, dayData.lunch, dayData.snacks, dayData.dinner];
  }, [selectedDay]);

  // Auth Actions
  const login = (userData) => {
    setUser(userData);
    setRole(userData.role || 'student');

    if (userData.comboPref === 'Combo 2 (Intl)') {
      setDietaryByRole(prev => {
        const updatedRole = { ...prev.student };
        DAYS_OF_WEEK.forEach(d => {
          updatedRole[d] = { ...updatedRole[d], lunch: 'Combo 2 (Intl)' };
        });
        return { ...prev, student: updatedRole };
      });
    }
    if (soundEnabled) soundEngine.playSuccess();
  };

  const logout = () => {
    setUser(null);
    if (soundEnabled) soundEngine.playPop();
  };

  // Helper: check if a meal's cut-off time has passed (only locks Today; future days stay open for advance RSVPs)
  const isCutoffPassed = useCallback((mealType, dayKey = selectedDay) => {
    if (dayKey !== TODAY_KEY) return false;
    const cutoff = CANTEEN_DATA.cutoffTimes[mealType];
    if (!cutoff) return false;

    const [cutH, cutM] = cutoff.split(':').map(Number);
    const [curH, curM, curS] = currentTimeStr.split(':').map(Number);

    const cutoffSec = cutH * 3600 + cutM * 60;
    const currentSec = curH * 3600 + curM * 60 + (curS || 0);

    return currentSec >= cutoffSec;
  }, [currentTimeStr, selectedDay]);

  // Per-meal exact countdown string for Today
  const getMealCountdown = useCallback((mealType, dayKey = selectedDay) => {
    const cutoff = CANTEEN_DATA.cutoffTimes[mealType];
    if (!cutoff) return null;
    if (dayKey !== TODAY_KEY) return null;

    const [cutH, cutM] = cutoff.split(':').map(Number);
    const [curH, curM, curS] = currentTimeStr.split(':').map(Number);

    const diffSec = (cutH * 3600 + cutM * 60) - (curH * 3600 + curM * 60 + (curS || 0));
    if (diffSec <= 0) return null;

    const h = Math.floor(diffSec / 3600);
    const m = Math.floor((diffSec % 3600) / 60);
    const s = diffSec % 60;
    return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  }, [currentTimeStr, selectedDay]);

  // Countdown to next upcoming cutoff
  const countdownInfo = useMemo(() => {
    const [curH, curM, curS] = currentTimeStr.split(':').map(Number);
    const currentTotalSec = curH * 3600 + curM * 60 + (curS || 0);

    const cutoffs = [
      { meal: 'breakfast', title: 'Breakfast Cut-off', time: CANTEEN_DATA.cutoffTimes.breakfast },
      { meal: 'lunch', title: 'Lunch Cut-off', time: CANTEEN_DATA.cutoffTimes.lunch },
      { meal: 'snacks', title: 'Evening Snacks Cut-off', time: CANTEEN_DATA.cutoffTimes.snacks },
      { meal: 'dinner', title: 'Dinner Cut-off', time: CANTEEN_DATA.cutoffTimes.dinner },
      { meal: 'next_breakfast', title: 'Tomorrow Breakfast Cut-off', time: CANTEEN_DATA.cutoffTimes.breakfast, nextDay: true }
    ];

    for (const c of cutoffs) {
      const [cH, cM] = c.time.split(':').map(Number);
      let targetSec = cH * 3600 + cM * 60;
      if (c.nextDay) targetSec += 24 * 3600;

      const diffSec = targetSec - currentTotalSec;
      if (diffSec > 0) {
        const hours = Math.floor(diffSec / 3600);
        const minutes = Math.floor((diffSec % 3600) / 60);
        const seconds = diffSec % 60;

        return {
          mealType: c.meal.replace('next_', ''),
          title: c.title,
          cutoffTime: formatTime12h(c.time),
          cutoffTime24: c.time,
          remainingText: `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`,
          hours,
          minutes,
          seconds,
          isNextDay: Boolean(c.nextDay),
          isOpen: true
        };
      }
    }

    return {
      mealType: 'none',
      title: 'Daily Cut-offs Complete',
      cutoffTime: 'All Done',
      cutoffTime24: 'All Done',
      remainingText: '00h 00m 00s',
      hours: 0,
      minutes: 0,
      seconds: 0,
      isNextDay: false,
      isOpen: false
    };
  }, [currentTimeStr]);

  // Student & Faculty YES / NO Actions
  const setRsvpChoice = (mealType, willEat) => {
    if (isCutoffPassed(mealType)) return false;
    if (soundEnabled) soundEngine.playPop();

    setRsvpsByRole(prev => ({
      ...prev,
      [activeDinerRole]: {
        ...prev[activeDinerRole],
        [selectedDay]: {
          ...prev[activeDinerRole][selectedDay],
          [mealType]: willEat
        }
      }
    }));
    return true;
  };

  const toggleRsvp = (mealType) => {
    return setRsvpChoice(mealType, !rsvps[mealType]);
  };

  const updateDietaryPref = (mealType, pref) => {
    if (isCutoffPassed(mealType)) return;
    if (soundEnabled) soundEngine.playPop();

    setDietaryByRole(prev => ({
      ...prev,
      [activeDinerRole]: {
        ...prev[activeDinerRole],
        [selectedDay]: {
          ...prev[activeDinerRole][selectedDay],
          [mealType]: pref
        }
      }
    }));
  };

  const lockInMeal = (mealType) => {
    if (isCutoffPassed(mealType)) return null;

    setLockedByRole(prev => ({
      ...prev,
      [activeDinerRole]: {
        ...prev[activeDinerRole],
        [selectedDay]: {
          ...prev[activeDinerRole][selectedDay],
          [mealType]: true
        }
      }
    }));

    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const roleTag = activeDinerRole === 'faculty' ? 'FAC' : 'STU';
    const prefCode = (dietaryPrefs[mealType] || 'R')[0].toUpperCase();
    const token = `CIQ-${roleTag}-${selectedDay.toUpperCase()}-${mealType[0].toUpperCase()}${prefCode}-${randomHex}`;

    setPassesByRole(prev => ({
      ...prev,
      [activeDinerRole]: {
        ...prev[activeDinerRole],
        [selectedDay]: {
          ...prev[activeDinerRole][selectedDay],
          [mealType]: {
            token,
            lockedAt: currentTimeStr,
            attending: rsvps[mealType],
            diet: dietaryPrefs[mealType],
            day: selectedDay,
            roleType: activeDinerRole
          }
        }
      }
    }));

    setPersonalStats(prev => ({
      ...prev,
      mealsPrevented: prev.mealsPrevented + 1,
      wastePreventedKg: Math.round((prev.wastePreventedKg + 0.35) * 10) / 10,
      co2SavedKg: Math.round((prev.co2SavedKg + 0.85) * 10) / 10
    }));

    if (soundEnabled) soundEngine.playSuccess();
    return token;
  };

  const setTimePreset = (timeStr) => {
    if (soundEnabled) soundEngine.playPop();
    setIsSimulatedTime(true);
    setSelectedDay(TODAY_KEY);
    setCurrentTimeStr(timeStr.length === 5 ? `${timeStr}:00` : timeStr);
  };

  const setManualTime = (hhmm) => {
    if (!hhmm) return;
    setIsSimulatedTime(true);
    setCurrentTimeStr(`${hhmm}:00`);
  };

  const useLiveTime = () => {
    if (soundEnabled) soundEngine.playPop();
    setIsSimulatedTime(false);
    setIsClockRunning(true);
    setCurrentTimeStr(getSystemTimeStr());
    setSelectedDay(TODAY_KEY);
  };

  // Admin Dynamic Thali Breakdown (Students + Faculty)
  const confirmedThaliBreakdown = useMemo(() => {
    const dayAnalytics = CANTEEN_DATA.weeklyAnalytics.find(d => d.day === selectedDay);
    const dayLunchBase = dayAnalytics ? dayAnalytics.actualRsvp : CANTEEN_DATA.baseRsvps.lunch;
    const ratio = dayLunchBase / CANTEEN_DATA.baseRsvps.lunch;

    const studentRsvp = rsvpsByRole.student?.[selectedDay] || {};
    const facultyRsvp = rsvpsByRole.faculty?.[selectedDay] || {};

    const breakdown = {};
    ['breakfast', 'lunch', 'snacks', 'dinner'].forEach(m => {
      const totalBase = m === 'lunch' ? dayLunchBase : Math.round(CANTEEN_DATA.baseRsvps[m] * ratio);
      // Split campus base into ~92% students and ~8% faculty
      const baseFaculty = Math.round(totalBase * 0.08);
      const baseStudents = totalBase - baseFaculty;

      const studentCount = baseStudents + (studentRsvp[m] ? 1 : 0);
      const facultyCount = baseFaculty + (facultyRsvp[m] ? 1 : 0);
      breakdown[m] = {
        studentCount,
        facultyCount,
        total: studentCount + facultyCount
      };
    });

    return breakdown;
  }, [rsvpsByRole, selectedDay]);

  const confirmedStudents = useMemo(() => ({
    breakfast: confirmedThaliBreakdown.breakfast.total,
    lunch: confirmedThaliBreakdown.lunch.total,
    snacks: confirmedThaliBreakdown.snacks.total,
    dinner: confirmedThaliBreakdown.dinner.total
  }), [confirmedThaliBreakdown]);

  // Combo-wise Meal Distribution (Combo 1 Regular, Combo 2 International, Jain)
  const comboBreakdown = useMemo(() => {
    const lunchTotal = confirmedThaliBreakdown.lunch.total;
    const stuPref = dietaryByRole.student?.[selectedDay]?.lunch || 'Combo 1 (Regular)';
    const facPref = dietaryByRole.faculty?.[selectedDay]?.lunch || 'Combo 1 (Regular)';
    const stuEating = rsvpsByRole.student?.[selectedDay]?.lunch;
    const facEating = rsvpsByRole.faculty?.[selectedDay]?.lunch;

    let combo2 = Math.round(lunchTotal * 0.18);
    let jain = Math.round(lunchTotal * 0.11);
    let combo1 = Math.max(0, lunchTotal - combo2 - jain);

    if (stuEating) {
      if (stuPref.includes('Combo 2')) { combo2 += 1; combo1 = Math.max(0, combo1 - 1); }
      else if (stuPref.includes('Jain')) { jain += 1; combo1 = Math.max(0, combo1 - 1); }
    }
    if (facEating) {
      if (facPref.includes('Combo 2')) { combo2 += 1; combo1 = Math.max(0, combo1 - 1); }
      else if (facPref.includes('Jain')) { jain += 1; combo1 = Math.max(0, combo1 - 1); }
    }

    return {
      combo1,
      combo2Intl: combo2,
      jain,
      total: combo1 + combo2 + jain
    };
  }, [confirmedThaliBreakdown, dietaryByRole, rsvpsByRole, selectedDay]);

  // Flatten all generated passes across roles & days for Meal History and Pass Verification
  const allPassesList = useMemo(() => {
    const list = [];
    ['student', 'faculty'].forEach(rKey => {
      const byDay = passesByRole[rKey] || {};
      Object.entries(byDay).forEach(([day, meals]) => {
        Object.entries(meals || {}).forEach(([mealType, passObj]) => {
          if (passObj && passObj.token) {
            list.push({ ...passObj, mealType, day, roleType: passObj.roleType || rKey });
          }
        });
      });
    });
    return list;
  }, [passesByRole]);

  const verifyPassToken = useCallback((rawToken) => {
    const cleaned = (rawToken || '').trim().toUpperCase();
    if (!cleaned) return null;
    const found = allPassesList.find(p => p.token.toUpperCase() === cleaned);
    if (found) {
      return { valid: true, ...found };
    }
    if (cleaned.startsWith('CIQ-') && cleaned.length >= 10) {
      return {
        valid: true,
        token: cleaned,
        day: selectedDay,
        mealType: 'lunch',
        diet: cleaned.includes('-FAC-') ? 'Faculty Dining' : 'Combo 1 (Regular)',
        attending: true,
        roleType: cleaned.includes('-FAC-') ? 'faculty' : 'student',
        lockedAt: '08:42:15',
        isSimulatedSample: true
      };
    }
    return { valid: false, token: cleaned };
  }, [allPassesList, selectedDay]);

  const resetDemo = () => {
    localStorage.clear();
    setUser(null);
    setRole('student');
    setSelectedDay(TODAY_KEY);
    setIsSimulatedTime(false);
    setCurrentTimeStr(getSystemTimeStr());
    setIsClockRunning(true);
    setRsvpsByRole(createDefaultRoleState(
      { breakfast: false, lunch: true, snacks: true, dinner: true },
      { breakfast: false, lunch: true, snacks: true, dinner: false }
    ));
    setLockedByRole(createDefaultRoleState(
      { breakfast: false, lunch: false, snacks: false, dinner: false },
      { breakfast: false, lunch: false, snacks: false, dinner: false }
    ));
    setPassesByRole(createDefaultRoleState({}, {}));
    setBufferMarginPercent(4);
    setSelectedAdminMeal('lunch');
    setPersonalStats({
      mealsPrevented: 12,
      wastePreventedKg: 2.8,
      streakDays: 7,
      co2SavedKg: 7.0
    });
  };

  const value = {
    user,
    login,
    logout,
    soundEnabled,
    toggleSound,
    role,
    setRole,
    activeDinerRole,
    selectedDay,
    setSelectedDay,
    currentDayMenuList,
    currentTimeStr,
    setCurrentTimeStr,
    setManualTime,
    useLiveTime,
    isSimulatedTime,
    isClockRunning,
    setIsClockRunning,
    setTimePreset,
    isCutoffPassed,
    getMealCountdown,
    countdownInfo,
    rsvps,
    setRsvpChoice,
    toggleRsvp,
    dietaryPrefs,
    updateDietaryPref,
    lockedIn,
    lockInMeal,
    mealPasses,
    bufferMarginPercent,
    setBufferMarginPercent,
    selectedAdminMeal,
    setSelectedAdminMeal,
    confirmedStudents,
    confirmedThaliBreakdown,
    comboBreakdown,
    allPassesList,
    verifyPassToken,
    activeNav,
    setActiveNav,
    searchQuery,
    setSearchQuery,
    personalStats,
    resetDemo
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
