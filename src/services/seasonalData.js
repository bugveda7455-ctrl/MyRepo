// Seasonal averages and advice service with multi-language support
import { getTranslation } from '../utils/translations';

// Base seasonal data (without language-specific text)
const baseSeasonalAverages = {
  summer: { 
    months: [3, 4, 5], 
    avgUnits: 450, 
    range: { min: 350, max: 600 },
    icon: "☀️",
    messageKey: "summerMsg",
    nameKey: "summer",
    tipsKeys: [
      "setAcTemp",
      "useFans",
      "closeCurtains",
      "serviceAc",
      "starRated"
    ]
  },
  monsoon: { 
    months: [6, 7, 8], 
    avgUnits: 300,
    range: { min: 250, max: 400 },
    icon: "🌧️",
    messageKey: "monsoonMsg",
    nameKey: "monsoon",
    tipsKeys: [
      "naturalLight",
      "keepDry",
      "dehumidifiers",
      "checkLeakage"
    ]
  },
  winter: { 
    months: [11, 12, 1], 
    avgUnits: 250,
    range: { min: 200, max: 350 },
    icon: "❄️",
    messageKey: "winterMsg",
    nameKey: "winter",
    tipsKeys: [
      "geyserUsage",
      "insulateHeaters",
      "roomHeaters",
      "sunlight"
    ]
  },
  spring: { 
    months: [2, 9, 10], 
    avgUnits: 280,
    range: { min: 230, max: 380 },
    icon: "🌸",
    messageKey: "springMsg",
    nameKey: "spring",
    tipsKeys: [
      "optimalTime",
      "naturalVentilation",
      "planOffPeak",
      "annualMaintenance"
    ]
  }
};

// Get seasonal averages with language support
export const getSeasonalAverages = (language = 'hinglish') => {
  const seasons = {};
  
  for (const [season, data] of Object.entries(baseSeasonalAverages)) {
    seasons[season] = {
      ...data,
      name: getTranslation(data.nameKey, language),
      message: getTranslation(data.messageKey, language),
      tips: data.tipsKeys.map(key => getTranslation(key, language))
    };
  }
  
  return seasons;
};

// Get current season based on month with language support
export const getCurrentSeason = (month, language = 'hinglish') => {
  const seasons = getSeasonalAverages(language);
  for (const [season, data] of Object.entries(seasons)) {
    if (data.months.includes(month)) {
      return { season, ...data };
    }
  }
  return { season: 'spring', ...seasons.spring };
};

// Get seasonal advice with detailed analysis and language support
export const getSeasonalAdvice = (units, currentMonth, language = 'hinglish', previousUnits = null, previousMonth = null) => {
  const season = getCurrentSeason(currentMonth, language);
  const t = (key) => getTranslation(key, language);
  
  const comparison = {
    isHigher: units > season.avgUnits,
    difference: units - season.avgUnits,
    percentageDiff: ((units - season.avgUnits) / season.avgUnits) * 100,
    status: '',
    message: ''
  };
  
  // Determine status with language support
  if (comparison.percentageDiff <= -20) {
    comparison.status = 'excellent';
    comparison.message = `${t('excellent')} ${Math.abs(Math.round(comparison.percentageDiff))}% ${t('lessThanAverage')} ${season.name} ${t('consumption') || ''}`;
  } else if (comparison.percentageDiff < 0) {
    comparison.status = 'good';
    comparison.message = `${t('good')} ${Math.abs(Math.round(comparison.percentageDiff))}% ${t('lessThanAverage')}`;
  } else if (comparison.percentageDiff <= 20) {
    comparison.status = 'average';
    comparison.message = `${t('closeToAverage')} ${season.name} ${t('average') || 'average'}`;
  } else if (comparison.percentageDiff <= 50) {
    comparison.status = 'high';
    comparison.message = `${t('higherThanAverage')} ${Math.round(comparison.percentageDiff)}% ${t('aboveAverage')}`;
  } else {
    comparison.status = 'very_high';
    comparison.message = `${t('veryHigh')} ${Math.round(comparison.percentageDiff)}% ${t('aboveAverage')}`;
  }
  
  // Calculate potential savings
  const potentialSavings = Math.max(0, units - season.avgUnits) * 5.5;
  const co2Impact = units * 0.82;
  
  // Previous month comparison
  let previousComparison = null;
  if (previousUnits && previousMonth) {
    const monthOverMonth = {
      difference: units - previousUnits,
      percentageChange: ((units - previousUnits) / previousUnits) * 100,
      trend: units > previousUnits ? 'increasing' : 'decreasing'
    };
    
    previousComparison = {
      ...monthOverMonth,
      message: monthOverMonth.trend === 'increasing' 
        ? `${t('consumptionIncreased')} ${Math.abs(Math.round(monthOverMonth.percentageChange))}% ${t('fromLastMonth')}`
        : `${t('consumptionDecreased')} ${Math.abs(Math.round(monthOverMonth.percentageChange))}% ${t('fromLastMonth')}`
    };
  }
  
  return {
    season: season.season,
    seasonName: season.name,
    seasonIcon: season.icon,
    seasonMessage: season.message,
    averageUnits: season.avgUnits,
    normalRange: season.range,
    comparison,
    potentialSavings: Math.round(potentialSavings),
    co2Impact: Math.round(co2Impact),
    previousComparison,
    tips: getPersonalizedTips(units, season, comparison, language),
    recommendations: getRecommendations(units, season, comparison, language),
    language
  };
};

// Get personalized tips based on consumption with language support
const getPersonalizedTips = (units, season, comparison, language) => {
  const t = (key) => getTranslation(key, language);
  const tips = [...season.tips];
  
  if (comparison.status === 'very_high' || comparison.status === 'high') {
    tips.unshift(
      t('immediateAction'),
      `${t('potentialSavings')} ₹${Math.round(comparison.difference * 5.5)} ${t('byReducing')}`
    );
  } else if (comparison.status === 'excellent') {
    tips.unshift(
      t('outstanding'),
      t('shareTips')
    );
  } else if (comparison.status === 'good') {
    tips.unshift(
      "👍 Good progress! Keep optimizing for better savings",
      t('challenge')
    );
  }
  
  // Add specific tips based on units
  if (units > 500) {
    tips.push(
      t('energyAudit'),
      t('replaceAppliances'),
      t('smartPower')
    );
  } else if (units > 300) {
    tips.push(
      t('offPeak'),
      t('unplugDevices'),
      t('ledBulbs')
    );
  } else if (units < 200) {
    tips.push(
      "🌟 You're setting an example! Consider helping neighbors",
      "📊 Track your usage pattern to maintain efficiency"
    );
  }
  
  // Add seasonal specific tips
  if (season.season === 'summer') {
    tips.push(t('setAcTemp'));
  } else if (season.season === 'winter') {
    tips.push(t('geyserUsage'));
  }
  
  return [...new Set(tips)].slice(0, 8);
};

// Get actionable recommendations with language support
const getRecommendations = (units, season, comparison, language) => {
  const t = (key) => getTranslation(key, language);
  const recommendations = [];
  
  if (comparison.status === 'very_high') {
    recommendations.push({
      priority: 'high',
      priorityLabel: t('high'),
      action: t('energyAudit'),
      estimatedSavings: '15-25%',
      difficulty: t('medium'),
      cost: '₹2000-5000'
    });
    recommendations.push({
      priority: 'high',
      priorityLabel: t('high'),
      action: t('replaceAppliances'),
      estimatedSavings: '10-20%',
      difficulty: t('easy'),
      cost: '₹5000-20000'
    });
    recommendations.push({
      priority: 'urgent',
      priorityLabel: t('high'),
      action: 'Monitor usage during peak hours',
      estimatedSavings: '5-10%',
      difficulty: t('easy'),
      cost: t('free'),
      roi: 'Immediate'
    });
  } else if (comparison.status === 'high') {
    recommendations.push({
      priority: 'medium',
      priorityLabel: t('medium'),
      action: 'Install motion sensors for lighting',
      estimatedSavings: '5-10%',
      difficulty: t('medium'),
      cost: '₹1000-3000'
    });
    recommendations.push({
      priority: 'high',
      priorityLabel: t('high'),
      action: 'Use timer switches for water heaters',
      estimatedSavings: '8-12%',
      difficulty: t('easy'),
      cost: '₹500-1000'
    });
  }
  
  if (units > season.avgUnits * 1.2) {
    recommendations.push({
      priority: 'medium',
      priorityLabel: t('medium'),
      action: 'Install motion sensors for lighting',
      estimatedSavings: '5-10%',
      difficulty: t('medium')
    });
  }
  
  if (season.season === 'summer') {
    recommendations.push({
      priority: 'high',
      priorityLabel: t('high'),
      action: t('serviceAc'),
      estimatedSavings: '5-15%',
      difficulty: t('easy'),
      cost: '₹500-1500'
    });
    recommendations.push({
      priority: 'medium',
      priorityLabel: t('medium'),
      action: 'Install reflective window films',
      estimatedSavings: '8-12%',
      difficulty: 'medium',
      cost: '₹2000-5000'
    });
  }
  
  if (season.season === 'winter') {
    recommendations.push({
      priority: 'medium',
      priorityLabel: t('medium'),
      action: 'Use timer for water heaters',
      estimatedSavings: '10-15%',
      difficulty: t('easy'),
      cost: t('free')
    });
  }
  
  if (units > season.avgUnits * 1.5) {
    recommendations.push({
      priority: 'high',
      priorityLabel: t('high'),
      action: 'Consider solar panel installation',
      estimatedSavings: '40-60%',
      difficulty: t('hard'),
      cost: '₹50000-150000',
      roi: '3-5 years'
    });
  }
  
  return recommendations;
};

// Compare with previous year with language support
export const compareWithLastYear = (currentUnits, currentMonth, language = 'hinglish', lastYearUnits = null) => {
  if (!lastYearUnits) return null;
  
  const t = (key) => getTranslation(key, language);
  const difference = currentUnits - lastYearUnits;
  const percentageChange = (difference / lastYearUnits) * 100;
  const estimatedSavings = Math.abs(difference) * 5.5;
  
  return {
    difference,
    percentageChange,
    isImproved: difference < 0,
    estimatedSavings: Math.round(estimatedSavings),
    message: difference < 0 
      ? `🎉 ${Math.abs(Math.round(percentageChange))}% ${t('improvement')}! ${t('saved')} ₹${Math.round(estimatedSavings)}`
      : `📈 ${Math.round(percentageChange)}% ${t('higher')} ${t('thanLastYear')}. ${t('additional')} ₹${Math.round(estimatedSavings)} ${t('spent')}`,
    advice: difference < 0
      ? t('greatConsistency')
      : t('reviewChanges')
  };
};

// Get energy saving score with language support
export const getEnergyScore = (units, season, language = 'hinglish', connectionType = 'domestic', previousScore = null) => {
  const t = (key) => getTranslation(key, language);
  let score = 100;
  const deductions = [];
  
  // Deduct points based on consumption vs average
  const avgUnits = season.avgUnits;
  if (units > avgUnits) {
    const excess = (units - avgUnits) / avgUnits;
    if (excess > 1) {
      score -= 40;
      deductions.push({ reason: 'Extremely high consumption', points: -40 });
    } else if (excess > 0.5) {
      score -= 25;
      deductions.push({ reason: 'Very high consumption', points: -25 });
    } else if (excess > 0.2) {
      score -= 15;
      deductions.push({ reason: 'Above average consumption', points: -15 });
    } else {
      score -= 5;
      deductions.push({ reason: 'Slightly above average', points: -5 });
    }
  } else if (units < avgUnits * 0.6) {
    score = Math.min(100, score + 8);
    deductions.push({ reason: 'Exceptional savings', points: '+8' });
  } else if (units < avgUnits * 0.8) {
    score = Math.min(100, score + 5);
    deductions.push({ reason: 'Good savings', points: '+5' });
  }
  
  // Seasonal adjustment
  if (season.comparison?.status === 'excellent') {
    score += 5;
    deductions.push({ reason: 'Excellent seasonal performance', points: '+5' });
  } else if (season.comparison?.status === 'very_high') {
    score -= 10;
    deductions.push({ reason: 'Poor seasonal adjustment', points: -10 });
  }
  
  // Connection type adjustment
  if (connectionType === 'commercial') {
    score = Math.max(0, score - 15);
    deductions.push({ reason: 'Commercial connection (higher baseline)', points: -15 });
  }
  
  score = Math.max(0, Math.min(100, Math.round(score)));
  
  // Get improvement if previous score exists
  let improvement = null;
  if (previousScore) {
    improvement = {
      change: score - previousScore,
      status: score > previousScore ? 'improved' : score < previousScore ? 'declined' : 'stable',
      message: score > previousScore 
        ? `🎉 Improved by ${score - previousScore} points!`
        : score < previousScore
        ? `⚠️ Declined by ${previousScore - score} points`
        : `Maintained same score`
    };
  }
  
  // Get feedback based on score
  let feedback = '';
  if (score >= 80) feedback = t('scoreFeedback').excellent;
  else if (score >= 60) feedback = t('scoreFeedback').good;
  else if (score >= 40) feedback = t('scoreFeedback').average;
  else if (score >= 20) feedback = t('scoreFeedback').poor;
  else feedback = t('scoreFeedback').critical;
  
  return {
    score,
    grade: getGrade(score),
    gradeLabel: getGradeLabel(score, language),
    feedback,
    deductions,
    improvement,
    percentile: getPercentile(score),
    nextTarget: getNextTarget(score),
    badges: getBadges(score, season, language)
  };
};

// Helper functions for energy score
const getGrade = (score) => {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B+';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 40) return 'D';
  return 'F';
};

const getGradeLabel = (score, language) => {
  const t = (key) => getTranslation(key, language);
  if (score >= 80) return t('gradeA');
  if (score >= 60) return t('gradeB');
  if (score >= 40) return t('gradeC');
  if (score >= 20) return t('gradeD');
  return t('gradeF');
};

const getPercentile = (score) => {
  if (score >= 90) return 98;
  if (score >= 80) return 85;
  if (score >= 70) return 70;
  if (score >= 60) return 55;
  if (score >= 50) return 40;
  if (score >= 40) return 25;
  return 10;
};

const getNextTarget = (score) => {
  if (score < 60) return 60;
  if (score < 70) return 70;
  if (score < 80) return 80;
  if (score < 90) return 90;
  return 95;
};

const getBadges = (score, season, language) => {
  const t = (key) => getTranslation(key, language);
  const badges = [];
  
  if (score >= 80) badges.push({ name: 'Energy Champion', icon: '🏆' });
  if (season.comparison?.status === 'excellent') badges.push({ name: 'Seasonal Star', icon: '⭐' });
  if (season.potentialSavings === 0) badges.push({ name: 'Zero Waste', icon: '♻️' });
  if (season.co2Impact < 200) badges.push({ name: 'Eco Friendly', icon: '🌱' });
  
  return badges;
};

// Get community comparison with language support
export const getCommunityComparison = (units, language = 'hinglish', area = 'urban', connectionType = 'domestic') => {
  const t = (key) => getTranslation(key, language);
  
  const communityAverages = {
    domestic: {
      urban: { min: 300, avg: 420, max: 600, topPercentile: 350 },
      'semi-urban': { min: 200, avg: 320, max: 480, topPercentile: 260 },
      rural: { min: 150, avg: 250, max: 400, topPercentile: 200 }
    },
    commercial: {
      urban: { min: 600, avg: 850, max: 1200, topPercentile: 700 },
      'semi-urban': { min: 450, avg: 650, max: 900, topPercentile: 520 },
      rural: { min: 350, avg: 500, max: 750, topPercentile: 420 }
    }
  };
  
  const community = communityAverages[connectionType]?.[area] || communityAverages.domestic.urban;
  let percentile;
  let rank;
  
  if (units <= community.min) {
    percentile = 95;
    rank = 'Excellent';
  } else if (units <= community.topPercentile) {
    percentile = 85;
    rank = 'Very Good';
  } else if (units <= community.avg) {
    percentile = 65;
    rank = 'Average';
  } else if (units <= community.max) {
    percentile = 35;
    rank = 'Below Average';
  } else {
    percentile = 10;
    rank = 'Poor';
  }
  
  const savingsNeeded = Math.max(0, units - community.avg);
  const potentialMonthlySavings = savingsNeeded * 5.5;
  
  let message = '';
  if (language === 'hi') {
    message = `आप ${percentile}% ${area === 'urban' ? 'शहरी' : area === 'rural' ? 'ग्रामीण' : 'अर्ध-शहरी'} ${connectionType === 'domestic' ? 'घरेलू' : 'वाणिज्यिक'} उपभोक्ताओं से अधिक बिजली का उपयोग करते हैं`;
  } else if (language === 'hinglish') {
    message = `Aap ${percentile}% ${area === 'urban' ? 'shehri' : area === 'rural' ? 'grameen' : 'ardh-shehri'} ${connectionType === 'domestic' ? 'gharelu' : 'vanijyik'} upbhoktao se zyada bijli ka upyog karte hain`;
  } else {
    message = `You consume more than ${percentile}% of ${area} ${connectionType} households`;
  }
  
  return {
    area,
    areaLabel: area === 'urban' ? 'Urban' : area === 'rural' ? 'Rural' : 'Semi-Urban',
    connectionType,
    average: community.avg,
    range: { min: community.min, max: community.max },
    percentile,
    rank,
    savingsNeeded: Math.round(savingsNeeded),
    potentialMonthlySavings: Math.round(potentialMonthlySavings),
    message,
    suggestion: rank === 'Poor' || rank === 'Below Average' 
      ? `Try to reduce consumption by ${Math.round(savingsNeeded)} units to save ₹${Math.round(potentialMonthlySavings)}/month`
      : rank === 'Excellent' 
      ? "Great job! You're setting an example for your community"
      : "Keep monitoring to maintain your rank"
  };
};

// Estimate appliance-wise consumption
export const estimateApplianceUsage = (units, language = 'hinglish', householdSize = 3) => {
  const t = (key) => getTranslation(key, language);
  
  const estimates = {
    ac: { 
      percentage: 35, 
      units: units * 0.35, 
      tips: t('setAcTemp'),
      label: t('ac')
    },
    refrigerator: { 
      percentage: 15, 
      units: units * 0.15, 
      tips: "Keep at 4°C, don't overfill",
      label: t('refrigerator')
    },
    lighting: { 
      percentage: 12, 
      units: units * 0.12, 
      tips: t('ledBulbs'),
      label: t('lighting')
    },
    fans: { 
      percentage: 10, 
      units: units * 0.10, 
      tips: "Use BLDC fans for 50% less consumption",
      label: t('fans')
    },
    waterHeater: { 
      percentage: 8, 
      units: units * 0.08, 
      tips: t('geyserUsage'),
      label: t('waterHeater')
    },
    tv: { 
      percentage: 7, 
      units: units * 0.07, 
      tips: "Turn off when not in use",
      label: t('tv')
    },
    kitchen: { 
      percentage: 8, 
      units: units * 0.08, 
      tips: "Use microwave instead of oven",
      label: t('kitchen')
    },
    others: { 
      percentage: 5, 
      units: units * 0.05, 
      tips: t('unplugDevices'),
      label: t('others')
    }
  };
  
  // Adjust for household size
  if (householdSize > 5) {
    estimates.refrigerator.units *= 1.2;
    estimates.lighting.units *= 1.3;
  } else if (householdSize < 2) {
    estimates.ac.units *= 0.7;
    estimates.refrigerator.units *= 0.8;
  }
  
  // Round units
  for (const key in estimates) {
    estimates[key].units = Math.round(estimates[key].units);
  }
  
  return estimates;
};

// Complete analysis function that returns everything
export const analyzeWithSeasonal = (units, language = 'hinglish', previousUnits = null, area = 'urban', connectionType = 'domestic', householdSize = 3) => {
  const currentMonth = new Date().getMonth() + 1;
  const previousMonth = currentMonth - 1;
  
  const seasonalAdvice = getSeasonalAdvice(units, currentMonth, language, previousUnits, previousMonth);
  const energyScore = getEnergyScore(units, seasonalAdvice, language, connectionType);
  const communityComparison = getCommunityComparison(units, language, area, connectionType);
  const applianceEstimates = estimateApplianceUsage(units, language, householdSize);
  const yearComparison = compareWithLastYear(units, currentMonth, language);
  
  return {
    success: true,
    data: {
      units,
      seasonalAdvice,
      energyScore,
      communityComparison,
      applianceEstimates,
      yearComparison,
      timestamp: new Date().toISOString(),
      summary: {
        status: seasonalAdvice.comparison.status,
        statusLabel: seasonalAdvice.comparison.message,
        savings: seasonalAdvice.potentialSavings,
        co2Reduction: seasonalAdvice.co2Impact,
        score: energyScore.score,
        grade: energyScore.grade,
        rank: communityComparison.rank
      }
    },
    language
  };
};

// Export all utilities
export default {
  getSeasonalAverages,
  getCurrentSeason,
  getSeasonalAdvice,
  compareWithLastYear,
  getEnergyScore,
  getCommunityComparison,
  estimateApplianceUsage,
  analyzeWithSeasonal
};