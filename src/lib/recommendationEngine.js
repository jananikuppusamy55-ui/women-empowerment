// TN Magalir – Scheme Recommendation Engine
import schemes from '@/data/schemes';

const INCOME_ORDER = ['below50k', '50kTo1L', '1LTo2L', '2LTo3L', '3LTo5L', 'above5L'];

function getIncomeIndex(income) {
    return INCOME_ORDER.indexOf(income);
}

/**
 * Calculate eligibility and recommendation score for a user against a scheme
 */
function calculateSchemeScore(scheme, userProfile) {
    let score = 0;
    let maxScore = 0;
    const reasons = [];
    const missingReqs = [];
    const eligibilityChecks = [];

    // Age check (weight: 25)
    maxScore += 25;
    const userAge = userProfile.age || 0;
    if (userAge >= scheme.eligibility.ageMin && userAge <= scheme.eligibility.ageMax) {
        score += 25;
        reasons.push({ en: `Your age (${userAge}) is within the eligible range`, ta: `உங்கள் வயது (${userAge}) தகுதி வரம்பிற்குள் உள்ளது` });
        eligibilityChecks.push({ field: 'age', passed: true });
    } else {
        missingReqs.push({ en: `Age must be ${scheme.eligibility.ageMin}-${scheme.eligibility.ageMax}`, ta: `வயது ${scheme.eligibility.ageMin}-${scheme.eligibility.ageMax} இருக்க வேண்டும்` });
        eligibilityChecks.push({ field: 'age', passed: false });
    }

    // Income check (weight: 20)
    if (scheme.eligibility.incomeMax) {
        maxScore += 20;
        const userIncomeIdx = getIncomeIndex(userProfile.annualIncome);
        const schemeIncomeIdx = getIncomeIndex(scheme.eligibility.incomeMax);
        if (userIncomeIdx >= 0 && schemeIncomeIdx >= 0 && userIncomeIdx <= schemeIncomeIdx) {
            score += 20;
            reasons.push({ en: 'Your income meets the requirement', ta: 'உங்கள் வருமானம் தேவையை பூர்த்தி செய்கிறது' });
            eligibilityChecks.push({ field: 'income', passed: true });
        } else if (userIncomeIdx < 0) {
            // No income data, partial score
            score += 10;
            eligibilityChecks.push({ field: 'income', passed: null });
        } else {
            missingReqs.push({ en: 'Your income may exceed the limit', ta: 'உங்கள் வருமானம் வரம்பை தாண்டியிருக்கலாம்' });
            eligibilityChecks.push({ field: 'income', passed: false });
        }
    }

    // Education check (weight: 20)
    if (scheme.eligibility.education && scheme.eligibility.education.length > 0) {
        maxScore += 20;
        if (scheme.eligibility.education.includes(userProfile.education)) {
            score += 20;
            reasons.push({ en: 'Your education level matches', ta: 'உங்கள் கல்வி நிலை பொருந்துகிறது' });
            eligibilityChecks.push({ field: 'education', passed: true });
        } else if (!userProfile.education) {
            score += 5;
            eligibilityChecks.push({ field: 'education', passed: null });
        } else {
            missingReqs.push({ en: 'Education level may not match', ta: 'கல்வி நிலை பொருந்தாமல் இருக்கலாம்' });
            eligibilityChecks.push({ field: 'education', passed: false });
        }
    }

    // Community check (weight: 15)
    if (scheme.eligibility.communities && scheme.eligibility.communities.length > 0) {
        maxScore += 15;
        if (scheme.eligibility.communities.includes(userProfile.community)) {
            score += 15;
            reasons.push({ en: 'Your community category is eligible', ta: 'உங்கள் சமூக வகை தகுதியானது' });
            eligibilityChecks.push({ field: 'community', passed: true });
        } else if (!userProfile.community) {
            score += 5;
            eligibilityChecks.push({ field: 'community', passed: null });
        } else {
            missingReqs.push({ en: 'Your community may not be eligible', ta: 'உங்கள் சமூகம் தகுதியற்றதாக இருக்கலாம்' });
            eligibilityChecks.push({ field: 'community', passed: false });
        }
    }

    // Marital status check (weight: 10)
    if (scheme.eligibility.maritalStatus && scheme.eligibility.maritalStatus.length > 0) {
        maxScore += 10;
        if (scheme.eligibility.maritalStatus.includes(userProfile.maritalStatus)) {
            score += 10;
            reasons.push({ en: 'Your marital status matches', ta: 'உங்கள் திருமண நிலை பொருந்துகிறது' });
            eligibilityChecks.push({ field: 'maritalStatus', passed: true });
        } else if (!userProfile.maritalStatus) {
            score += 3;
            eligibilityChecks.push({ field: 'maritalStatus', passed: null });
        } else {
            missingReqs.push({ en: 'Marital status requirement not met', ta: 'திருமண நிலை தேவையை பூர்த்தி செய்யவில்லை' });
            eligibilityChecks.push({ field: 'maritalStatus', passed: false });
        }
    }

    // Disability check (weight: 10)
    if (scheme.eligibility.disability && scheme.eligibility.disability.length > 0) {
        maxScore += 10;
        if (scheme.eligibility.disability.includes(userProfile.disability)) {
            score += 10;
            reasons.push({ en: 'Your disability status matches', ta: 'உங்கள் ஊனமுற்ற நிலை பொருந்துகிறது' });
            eligibilityChecks.push({ field: 'disability', passed: true });
        } else {
            missingReqs.push({ en: 'Disability status requirement not met', ta: 'ஊனமுற்ற நிலை தேவையை பூர்த்தி செய்யவில்லை' });
            eligibilityChecks.push({ field: 'disability', passed: false });
        }
    }

    const normalizedScore = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    const isEligible = eligibilityChecks.every(c => c.passed !== false);
    const isPartial = eligibilityChecks.some(c => c.passed === null);

    return {
        scheme,
        score: normalizedScore,
        isEligible,
        isPartial,
        reasons,
        missingReqs,
        eligibilityChecks,
    };
}

/**
 * Get personalized scheme recommendations for a user
 */
export function getRecommendations(userProfile, allSchemes = schemes) {
    if (!userProfile) return allSchemes.map(s => ({ scheme: s, score: 50, isEligible: false, isPartial: true, reasons: [], missingReqs: [], eligibilityChecks: [] }));

    const results = allSchemes
        .filter(s => s.isActive)
        .map(s => calculateSchemeScore(s, userProfile))
        .sort((a, b) => {
            // Eligible first, then by score
            if (a.isEligible && !b.isEligible) return -1;
            if (!a.isEligible && b.isEligible) return 1;
            return b.score - a.score;
        });

    return results;
}

/**
 * Check eligibility for a specific scheme
 */
export function checkEligibility(schemeId, userProfile, allSchemes = schemes) {
    const scheme = allSchemes.find(s => s.id === schemeId);
    if (!scheme) return null;
    return calculateSchemeScore(scheme, userProfile);
}

/**
 * Search and filter schemes
 */
export function searchSchemes(query, filters = {}, allSchemes = schemes, language = 'ta') {
    let results = [...allSchemes].filter(s => s.isActive);

    // Text search
    if (query) {
        const q = query.toLowerCase();
        results = results.filter(s =>
            s.name.en.toLowerCase().includes(q) ||
            s.name.ta.includes(q) ||
            s.description.en.toLowerCase().includes(q) ||
            s.description.ta.includes(q) ||
            s.benefitTags.some(tag => tag.toLowerCase().includes(q))
        );
    }

    // Age filter
    if (filters.ageGroup) {
        const [min, max] = filters.ageGroup.split('-').map(Number);
        results = results.filter(s =>
            s.eligibility.ageMin <= max && s.eligibility.ageMax >= min
        );
    }

    // Income filter
    if (filters.income) {
        const filterIdx = getIncomeIndex(filters.income);
        results = results.filter(s => {
            const schemeIdx = getIncomeIndex(s.eligibility.incomeMax);
            return schemeIdx >= filterIdx;
        });
    }

    // Community filter
    if (filters.community) {
        results = results.filter(s =>
            s.eligibility.communities.includes(filters.community)
        );
    }

    // Benefit type filter
    if (filters.benefitType) {
        results = results.filter(s =>
            s.benefitTags.includes(filters.benefitType)
        );
    }

    // Sorting
    if (filters.sortBy === 'deadline') {
        results.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    } else if (filters.sortBy === 'newest') {
        results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return results;
}
