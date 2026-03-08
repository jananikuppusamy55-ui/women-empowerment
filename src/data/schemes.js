// TN Magalir – Government Schemes Seed Data (20+ Real TN Schemes)

const schemes = [
    {
        id: 'scheme-001',
        name: { en: 'Moovalur Ramamirtham Ammaiyar Marriage Assistance Scheme', ta: 'மூவலூர் ராமமிர்தம் அம்மையார் திருமண உதவித் திட்டம்' },
        shortName: { en: 'Marriage Assistance', ta: 'திருமண உதவி' },
        description: {
            en: 'Financial assistance of ₹25,000 for the marriage of women from economically weaker sections. Additional ₹50,000 for degree holders.',
            ta: 'பொருளாதாரத்தில் நலிவுற்ற பிரிவினரின் பெண்களின் திருமணத்திற்கு ₹25,000 நிதி உதவி. பட்டதாரிகளுக்கு கூடுதல் ₹50,000.'
        },
        department: { en: 'Social Welfare & Women Empowerment', ta: 'சமூக நலம் & பெண்கள் மேம்பாடு' },
        benefitAmount: '₹25,000 - ₹75,000',
        benefitTags: ['cash', 'marriage'],
        icon: '💒',
        eligibility: {
            ageMin: 18, ageMax: 100,
            incomeMax: '3LTo5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm'],
            maritalStatus: ['unmarried'],
            gender: ['female'],
            rules: [
                { en: 'Bride must be above 18 years', ta: 'மணப்பெண் 18 வயதிற்கு மேல் இருக்க வேண்டும்' },
                { en: 'Family annual income below ₹5,00,000', ta: 'குடும்ப ஆண்டு வருமானம் ₹5,00,000க்கு கீழ்' },
                { en: 'Must be a Tamil Nadu resident', ta: 'தமிழ்நாட்டில் வசிப்பவராக இருக்க வேண்டும்' },
            ]
        },
        requiredDocuments: [
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Community Certificate', ta: 'சமூகச் சான்றிதழ்' },
            { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' },
            { en: 'Educational Certificate', ta: 'கல்விச் சான்றிதழ்' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tnsocialwelfare.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-002',
        name: { en: 'Chief Minister\'s Girl Child Protection Scheme', ta: 'முதலமைச்சரின் பெண் குழந்தை பாதுகாப்புத் திட்டம்' },
        shortName: { en: 'Girl Child Protection', ta: 'பெண் குழந்தை பாதுகாப்பு' },
        description: {
            en: 'Deposit scheme for girl children. ₹50,000 deposited for families with one girl child and no boy child. Maturity amount of ₹1,00,000 at age 18.',
            ta: 'பெண் குழந்தைகளுக்கான வைப்புத் திட்டம். ஒரு பெண் குழந்தை மட்டும் உள்ள குடும்பங்களுக்கு ₹50,000 வைப்பு. 18 வயதில் ₹1,00,000 முதிர்வுத் தொகை.'
        },
        department: { en: 'Social Welfare & Women Empowerment', ta: 'சமூக நலம் & பெண்கள் மேம்பாடு' },
        benefitAmount: '₹50,000 - ₹1,00,000',
        benefitTags: ['cash', 'educationTag'],
        icon: '👧',
        eligibility: {
            ageMin: 0, ageMax: 10,
            incomeMax: '1LTo2L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Girl child aged 0-10 years', ta: 'பெண் குழந்தை 0-10 வயது' },
                { en: 'Family with one girl child and no boy child', ta: 'ஒரு பெண் குழந்தை மட்டும் உள்ள குடும்பம்' },
                { en: 'Family income below ₹2,00,000', ta: 'குடும்ப வருமானம் ₹2,00,000க்கு கீழ்' },
            ]
        },
        requiredDocuments: [
            { en: 'Birth Certificate', ta: 'பிறப்புச் சான்றிதழ்' },
            { en: 'Family Income Certificate', ta: 'குடும்ப வருமானச் சான்றிதழ்' },
            { en: 'Aadhaar Card (Parent)', ta: 'ஆதார் அட்டை (பெற்றோர்)' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tnsocialwelfare.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-003',
        name: { en: 'Pudhumai Penn Scheme', ta: 'புதுமைப் பெண் திட்டம்' },
        shortName: { en: 'Pudhumai Penn', ta: 'புதுமைப் பெண்' },
        description: {
            en: 'Monthly stipend of ₹1,000 for girl students from government school background pursuing higher education. Total benefit during college period.',
            ta: 'அரசுப் பள்ளி பின்னணி கொண்ட உயர் கல்வி பயிலும் மாணவிகளுக்கு மாதம் ₹1,000 உதவித்தொகை.'
        },
        department: { en: 'Higher Education Department', ta: 'உயர்கல்வித் துறை' },
        benefitAmount: '₹1,000/month',
        benefitTags: ['cash', 'educationTag'],
        icon: '🎓',
        eligibility: {
            ageMin: 17, ageMax: 25,
            incomeMax: 'above5L',
            education: ['higherSecondary', 'undergraduate', 'postgraduate'],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Must have studied in government school', ta: 'அரசுப் பள்ளியில் படித்திருக்க வேண்டும்' },
                { en: 'Currently pursuing higher education', ta: 'தற்போது உயர்கல்வி பயிலுதல்' },
                { en: 'Must have passed 12th standard', ta: '12ஆம் வகுப்பு தேர்ச்சி பெற்றிருக்க வேண்டும்' },
            ]
        },
        requiredDocuments: [
            { en: '12th Marksheet', ta: '12ஆம் வகுப்பு மதிப்பெண் அட்டை' },
            { en: 'College Admission Proof', ta: 'கல்லூரி சேர்க்கை சான்று' },
            { en: 'Government School TC', ta: 'அரசுப் பள்ளி மாற்றுச் சான்றிதழ்' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tnsocialwelfare.tn.gov.in',
        deadline: '2026-08-31',
        isActive: true,
        createdAt: '2024-06-01',
    },
    {
        id: 'scheme-004',
        name: { en: 'Muthulakshmi Reddy Maternity Benefit Scheme', ta: 'முத்துலட்சுமி ரெட்டி மகப்பேறு நிதி உதவித் திட்டம்' },
        shortName: { en: 'Maternity Benefit', ta: 'மகப்பேறு நிதி உதவி' },
        description: {
            en: 'Financial assistance of ₹18,000 for pregnant women from economically weaker sections for the first two deliveries.',
            ta: 'பொருளாதாரத்தில் நலிவுற்ற கர்ப்பிணிப் பெண்களுக்கு முதல் இரண்டு பிரசவங்களுக்கு ₹18,000 நிதி உதவி.'
        },
        department: { en: 'Public Health and Preventive Medicine', ta: 'பொது சுகாதாரம் & நோய் தடுப்பு மருத்துவம்' },
        benefitAmount: '₹18,000',
        benefitTags: ['cash', 'health'],
        icon: '🤰',
        eligibility: {
            ageMin: 18, ageMax: 45,
            incomeMax: '3LTo5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: ['married'],
            gender: ['female'],
            rules: [
                { en: 'Pregnant woman for first or second delivery', ta: 'முதல் அல்லது இரண்டாவது பிரசவத்திற்கான கர்ப்பிணி' },
                { en: 'Must register at government hospital', ta: 'அரசு மருத்துவமனையில் பதிவு செய்ய வேண்டும்' },
                { en: 'Family income below ₹5,00,000', ta: 'குடும்ப வருமானம் ₹5,00,000க்கு கீழ்' },
            ]
        },
        requiredDocuments: [
            { en: 'Pregnancy Registration Card', ta: 'கர்ப்ப பதிவு அட்டை' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tnhealth.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-005',
        name: { en: 'Free Sewing Machine Scheme', ta: 'இலவச தையல் இயந்திரத் திட்டம்' },
        shortName: { en: 'Free Sewing Machine', ta: 'இலவச தையல் இயந்திரம்' },
        description: {
            en: 'Free sewing machine for women from economically weaker sections to support self-employment and skill development.',
            ta: 'சுய வேலைவாய்ப்பு & திறன் மேம்பாட்டிற்கு பொருளாதாரத்தில் நலிவுற்ற பெண்களுக்கு இலவச தையல் இயந்திரம்.'
        },
        department: { en: 'Adi Dravidar Welfare Department', ta: 'ஆதி திராவிட நலத்துறை' },
        benefitAmount: 'Free Sewing Machine',
        benefitTags: ['skill', 'employment_tag'],
        icon: '🧵',
        eligibility: {
            ageMin: 18, ageMax: 60,
            incomeMax: '1LTo2L',
            education: [],
            communities: ['sc', 'st'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Woman aged 18-60 years', ta: '18-60 வயது பெண்' },
                { en: 'Belongs to SC/ST community', ta: 'SC/ST சமூகத்தைச் சேர்ந்தவர்' },
                { en: 'Family income below ₹2,00,000', ta: 'குடும்ப வருமானம் ₹2,00,000க்கு கீழ்' },
            ]
        },
        requiredDocuments: [
            { en: 'Community Certificate', ta: 'சமூகச் சான்றிதழ்' },
            { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Ration Card', ta: 'ரேஷன் கார்டு' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-006',
        name: { en: 'Working Women Hostel Scheme', ta: 'வேலை செய்யும் பெண்கள் விடுதித் திட்டம்' },
        shortName: { en: 'Working Women Hostel', ta: 'பணிப் பெண்கள் விடுதி' },
        description: {
            en: 'Safe and affordable hostel accommodation for working women in urban areas with subsidized rent and shared facilities.',
            ta: 'நகர்ப்புறங்களில் வேலை செய்யும் பெண்களுக்கு மானிய வாடகையில் பாதுகாப்பான விடுதி வசதி.'
        },
        department: { en: 'Women Development Corporation', ta: 'பெண்கள் மேம்பாட்டுக் கழகம்' },
        benefitAmount: 'Subsidized Hostel',
        benefitTags: ['housing', 'employment_tag'],
        icon: '🏠',
        eligibility: {
            ageMin: 18, ageMax: 45,
            incomeMax: '3LTo5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: ['unmarried', 'widow', 'divorced', 'separated'],
            gender: ['female'],
            rules: [
                { en: 'Working woman aged 18-45', ta: '18-45 வயது வேலை செய்யும் பெண்' },
                { en: 'Employed in the specific city', ta: 'குறிப்பிட்ட நகரத்தில் வேலை செய்பவர்' },
                { en: 'Monthly income below ₹35,000', ta: 'மாத வருமானம் ₹35,000க்கு கீழ்' },
            ]
        },
        requiredDocuments: [
            { en: 'Employment Proof', ta: 'வேலை சான்று' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Salary Certificate', ta: 'சம்பளச் சான்றிதழ்' },
            { en: 'ID Photo', ta: 'புகைப்படம்' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-007',
        name: { en: 'Self-Help Group (SHG) Micro Credit Scheme', ta: 'சுய உதவிக் குழு நுண்கடன் திட்டம்' },
        shortName: { en: 'SHG Micro Credit', ta: 'சுய உதவிக் குழு கடன்' },
        description: {
            en: 'Micro loans up to ₹5,00,000 for women Self-Help Groups to start or expand small businesses and enterprises.',
            ta: 'சிறு தொழில்களைத் தொடங்க அல்லது விரிவாக்க பெண்கள் சுய உதவிக் குழுக்களுக்கு ₹5,00,000 வரை நுண்கடன்.'
        },
        department: { en: 'Tamil Nadu Corporation for Development of Women', ta: 'தமிழ்நாடு பெண்கள் மேம்பாட்டுக் கழகம்' },
        benefitAmount: 'Up to ₹5,00,000',
        benefitTags: ['loan', 'employment_tag'],
        icon: '🤝',
        eligibility: {
            ageMin: 18, ageMax: 65,
            incomeMax: '2LTo3L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Must be a member of an active SHG', ta: 'செயல்படும் சுய உதவிக் குழுவின் உறுப்பினராக இருக்க வேண்டும்' },
                { en: 'SHG must be at least 6 months old', ta: 'சுய உதவிக் குழு குறைந்தது 6 மாதம் பழையதாக இருக்க வேண்டும்' },
                { en: 'Regular savings and meeting attendance', ta: 'வழக்கமான சேமிப்பு & கூட்ட வருகை' },
            ]
        },
        requiredDocuments: [
            { en: 'SHG Registration', ta: 'சுய உதவிக் குழு பதிவு' },
            { en: 'Meeting Minutes', ta: 'கூட்ட நடவடிக்கைகள்' },
            { en: 'Savings Passbook', ta: 'சேமிப்பு பாஸ்புக்' },
            { en: 'Business Plan', ta: 'தொழில் திட்டம்' },
            { en: 'Member Aadhaar Cards', ta: 'உறுப்பினர் ஆதார் அட்டைகள்' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-008',
        name: { en: 'MGR Nutritious Meal Programme', ta: 'எம்.ஜி.ஆர். சத்துணவுத் திட்டம்' },
        shortName: { en: 'Nutritious Meal', ta: 'சத்துணவு' },
        description: {
            en: 'Free nutritious mid-day meal for pregnant and lactating mothers, and children below 6 at Anganwadi centers.',
            ta: 'அங்கன்வாடி மையங்களில் கர்ப்பிணி & பாலூட்டும் தாய்மார்களுக்கும் 6 வயதுக்குட்பட்ட குழந்தைகளுக்கும் இலவச சத்துணவு.'
        },
        department: { en: 'Social Welfare Department', ta: 'சமூக நலத்துறை' },
        benefitAmount: 'Free Nutritious Meals',
        benefitTags: ['nutrition', 'health'],
        icon: '🍱',
        eligibility: {
            ageMin: 0, ageMax: 45,
            incomeMax: 'above5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Pregnant or lactating mother, or girl child below 6', ta: 'கர்ப்பிணி அல்லது பாலூட்டும் தாய், அல்லது 6 வயதுக்குட்பட்ட பெண் குழந்தை' },
                { en: 'Must register at nearest Anganwadi center', ta: 'அருகிலுள்ள அங்கன்வாடி மையத்தில் பதிவு செய்ய வேண்டும்' },
            ]
        },
        requiredDocuments: [
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Pregnancy Card (if applicable)', ta: 'கர்ப்ப அட்டை (பொருந்தினால்)' },
            { en: 'Birth Certificate (for child)', ta: 'பிறப்புச் சான்றிதழ் (குழந்தைக்கு)' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-009',
        name: { en: 'Free Laptop for College Students', ta: 'கல்லூரி மாணவிகளுக்கு இலவச மடிக்கணினி' },
        shortName: { en: 'Free Laptop', ta: 'இலவச மடிக்கணினி' },
        description: {
            en: 'Free laptops for students joining college after passing 12th standard from government schools.',
            ta: 'அரசுப் பள்ளிகளில் 12ஆம் வகுப்பு தேர்ச்சி பெற்று கல்லூரியில் சேரும் மாணவிகளுக்கு இலவச மடிக்கணினி.'
        },
        department: { en: 'Higher Education Department', ta: 'உயர்கல்வித் துறை' },
        benefitAmount: 'Free Laptop',
        benefitTags: ['educationTag'],
        icon: '💻',
        eligibility: {
            ageMin: 17, ageMax: 22,
            incomeMax: 'above5L',
            education: ['higherSecondary', 'undergraduate'],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Passed 12th from government school', ta: 'அரசுப் பள்ளியில் 12ஆம் வகுப்பு தேர்ச்சி' },
                { en: 'Joined a recognized college', ta: 'அங்கீகரிக்கப்பட்ட கல்லூரியில் சேர்ந்தவர்' },
            ]
        },
        requiredDocuments: [
            { en: '12th Marksheet', ta: '12ஆம் வகுப்பு மதிப்பெண் அட்டை' },
            { en: 'Government School TC', ta: 'அரசுப் பள்ளி மாற்றுச் சான்றிதழ்' },
            { en: 'College ID', ta: 'கல்லூரி அடையாள அட்டை' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-09-30',
        isActive: true,
        createdAt: '2024-06-01',
    },
    {
        id: 'scheme-010',
        name: { en: 'Annai Teresa Women SHG Revolving Fund', ta: 'அன்னை தெரசா பெண்கள் சுய உதவிக் குழு சுழல் நிதி' },
        shortName: { en: 'SHG Revolving Fund', ta: 'சுழல் நிதி' },
        description: {
            en: 'Revolving fund assistance of ₹15,000 per Self-Help Group for income-generating activities.',
            ta: 'வருமானம் ஈட்டும் நடவடிக்கைகளுக்கு சுய உதவிக் குழுக்களுக்கு ₹15,000 சுழல் நிதி உதவி.'
        },
        department: { en: 'Tamil Nadu Corporation for Development of Women', ta: 'தமிழ்நாடு பெண்கள் மேம்பாட்டுக் கழகம்' },
        benefitAmount: '₹15,000 per SHG',
        benefitTags: ['cash', 'loan'],
        icon: '💰',
        eligibility: {
            ageMin: 18, ageMax: 65,
            incomeMax: '2LTo3L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Active SHG member', ta: 'செயல்படும் சுய உதவிக் குழு உறுப்பினர்' },
                { en: 'SHG registered for at least 1 year', ta: 'குழு குறைந்தது 1 வருடம் பதிவு' },
            ]
        },
        requiredDocuments: [
            { en: 'SHG Registration', ta: 'குழு பதிவு' },
            { en: 'Bank Account Details', ta: 'வங்கிக் கணக்கு விவரங்கள்' },
            { en: 'Income Proposal', ta: 'வருமான திட்ட முன்மொழிவு' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-011',
        name: { en: 'Free Bus Travel for Women', ta: 'பெண்களுக்கு இலவச பேருந்து பயணம்' },
        shortName: { en: 'Free Bus Travel', ta: 'இலவச பேருந்து' },
        description: {
            en: 'Free travel on all government buses (ordinary and express) for women across Tamil Nadu.',
            ta: 'தமிழ்நாடு முழுவதும் அனைத்து அரசு பேருந்துகளில் (சாதாரண & விரைவு) பெண்களுக்கு இலவச பயணம்.'
        },
        department: { en: 'Transport Department', ta: 'போக்குவரத்துத் துறை' },
        benefitAmount: 'Free Bus Travel',
        benefitTags: ['cash'],
        icon: '🚌',
        eligibility: {
            ageMin: 1, ageMax: 100,
            incomeMax: 'above5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'All women in Tamil Nadu', ta: 'தமிழ்நாட்டில் உள்ள அனைத்து பெண்கள்' },
                { en: 'Valid on government buses only', ta: 'அரசு பேருந்துகளில் மட்டும் பொருந்தும்' },
            ]
        },
        requiredDocuments: [
            { en: 'Any valid ID proof', ta: 'ஏதேனும் செல்லுபடியான அடையாளச் சான்று' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-012',
        name: { en: 'Cradle Baby Scheme', ta: 'தொட்டில் குழந்தைத் திட்டம்' },
        shortName: { en: 'Cradle Baby', ta: 'தொட்டில் குழந்தை' },
        description: {
            en: 'Scheme to prevent female infanticide by accepting unwanted newborn girl babies at designated government hospitals.',
            ta: 'குறிப்பிட்ட அரசு மருத்துவமனைகளில் விரும்பாத புதிதாகப் பிறந்த பெண் குழந்தைகளை ஏற்றுக்கொண்டு பெண் சிசுக் கொலையைத் தடுக்கும் திட்டம்.'
        },
        department: { en: 'Social Welfare Department', ta: 'சமூக நலத்துறை' },
        benefitAmount: 'Child Protection',
        benefitTags: ['health'],
        icon: '👶',
        eligibility: {
            ageMin: 0, ageMax: 1,
            incomeMax: 'above5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Newborn girl child', ta: 'புதிதாகப் பிறந்த பெண் குழந்தை' },
                { en: 'Available at designated hospitals', ta: 'குறிப்பிட்ட மருத்துவமனைகளில் கிடைக்கும்' },
            ]
        },
        requiredDocuments: [],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-013',
        name: { en: 'Free Education for SC/ST Women', ta: 'SC/ST பெண்களுக்கு இலவசக் கல்வி' },
        shortName: { en: 'Free Education SC/ST', ta: 'இலவசக் கல்வி' },
        description: {
            en: 'Complete fee waiver for SC/ST women students in all government and government-aided educational institutions.',
            ta: 'அனைத்து அரசு & அரசு உதவிபெறும் கல்வி நிலையங்களில் SC/ST பெண் மாணவிகளுக்கு முழு கட்டணம் தள்ளுபடி.'
        },
        department: { en: 'Adi Dravidar Welfare Department', ta: 'ஆதி திராவிட நலத்துறை' },
        benefitAmount: 'Full Fee Waiver',
        benefitTags: ['educationTag'],
        icon: '📚',
        eligibility: {
            ageMin: 5, ageMax: 30,
            incomeMax: 'above5L',
            education: ['primary', 'middle', 'secondary', 'higherSecondary', 'undergraduate', 'postgraduate', 'doctoral'],
            communities: ['sc', 'st'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Belongs to SC/ST community', ta: 'SC/ST சமூகத்தைச் சேர்ந்தவர்' },
                { en: 'Studying in government institution', ta: 'அரசு கல்வி நிலையத்தில் படிப்பவர்' },
            ]
        },
        requiredDocuments: [
            { en: 'Community Certificate', ta: 'சமூகச் சான்றிதழ்' },
            { en: 'School/College ID', ta: 'பள்ளி/கல்லூரி அடையாள அட்டை' },
            { en: 'Previous Year Marksheet', ta: 'முந்தைய வருட மதிப்பெண் அட்டை' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-014',
        name: { en: 'Widow Pension Scheme', ta: 'விதவைப் பெண்கள் ஓய்வூதியத் திட்டம்' },
        shortName: { en: 'Widow Pension', ta: 'விதவை ஓய்வூதியம்' },
        description: {
            en: 'Monthly pension of ₹1,000 for destitute widows to ensure financial security.',
            ta: 'நிர்க்கதியான விதவைகளுக்கு நிதிப் பாதுகாப்பை உறுதிசெய்ய மாதம் ₹1,000 ஓய்வூதியம்.'
        },
        department: { en: 'Social Welfare Department', ta: 'சமூக நலத்துறை' },
        benefitAmount: '₹1,000/month',
        benefitTags: ['cash', 'insurance'],
        icon: '🕊️',
        eligibility: {
            ageMin: 18, ageMax: 100,
            incomeMax: '50kTo1L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: ['widow'],
            gender: ['female'],
            rules: [
                { en: 'Must be a widow', ta: 'விதவையாக இருக்க வேண்டும்' },
                { en: 'Family income below ₹1,00,000', ta: 'குடும்ப வருமானம் ₹1,00,000க்கு கீழ்' },
                { en: 'Not receiving any other pension', ta: 'வேறு ஓய்வூதியம் பெறாதவர்' },
            ]
        },
        requiredDocuments: [
            { en: 'Husband\'s Death Certificate', ta: 'கணவரின் இறப்புச் சான்றிதழ்' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-015',
        name: { en: 'Differently Abled Women Pension', ta: 'மாற்றுத்திறனாளி பெண்கள் ஓய்வூதியம்' },
        shortName: { en: 'Disability Pension', ta: 'ஊனமுற்றோர் ஓய்வூதியம்' },
        description: {
            en: 'Monthly pension of ₹1,500 for differently abled women with 40% or more disability.',
            ta: '40% அல்லது அதற்கு மேல் ஊனமுற்ற பெண்களுக்கு மாதம் ₹1,500 ஓய்வூதியம்.'
        },
        department: { en: 'Differently Abled Welfare Department', ta: 'மாற்றுத்திறனாளிகள் நலத்துறை' },
        benefitAmount: '₹1,500/month',
        benefitTags: ['cash', 'health'],
        icon: '♿',
        eligibility: {
            ageMin: 18, ageMax: 100,
            incomeMax: '1LTo2L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            disability: ['physicalDisability', 'visualImpairment', 'hearingImpairment', 'intellectualDisability'],
            rules: [
                { en: 'Must have 40%+ disability certificate', ta: '40%+ ஊனமுற்ற சான்றிதழ் இருக்க வேண்டும்' },
                { en: 'Family income below ₹2,00,000', ta: 'குடும்ப வருமானம் ₹2,00,000க்கு கீழ்' },
            ]
        },
        requiredDocuments: [
            { en: 'Disability Certificate', ta: 'ஊனமுற்ற சான்றிதழ்' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-016',
        name: { en: 'THADCO Business Loan for Women', ta: 'THADCO பெண்கள் தொழில் கடன்' },
        shortName: { en: 'THADCO Business Loan', ta: 'THADCO தொழில் கடன்' },
        description: {
            en: 'Business loans up to ₹3,00,000 for SC/ST women entrepreneurs to start or expand businesses.',
            ta: 'SC/ST பெண் தொழில்முனைவோருக்கு தொழில் தொடங்க அல்லது விரிவாக்க ₹3,00,000 வரை தொழில் கடன்.'
        },
        department: { en: 'THADCO', ta: 'தாத்கோ' },
        benefitAmount: 'Up to ₹3,00,000',
        benefitTags: ['loan', 'employment_tag'],
        icon: '🏪',
        eligibility: {
            ageMin: 18, ageMax: 55,
            incomeMax: '2LTo3L',
            education: [],
            communities: ['sc', 'st'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'SC/ST woman aged 18-55', ta: '18-55 வயது SC/ST பெண்' },
                { en: 'Must have a viable business plan', ta: 'சாத்தியமான தொழில் திட்டம் இருக்க வேண்டும்' },
            ]
        },
        requiredDocuments: [
            { en: 'Community Certificate', ta: 'சமூகச் சான்றிதழ்' },
            { en: 'Business Proposal', ta: 'தொழில் முன்மொழிவு' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-017',
        name: { en: 'Free Bicycle for School Girls', ta: 'பள்ளி மாணவிகளுக்கு இலவசச் சைக்கிள்' },
        shortName: { en: 'Free Bicycle', ta: 'இலவசச் சைக்கிள்' },
        description: {
            en: 'Free bicycles for girl students studying in 11th standard in government schools to encourage higher education.',
            ta: 'உயர்கல்வியை ஊக்குவிக்க அரசுப் பள்ளிகளில் 11ஆம் வகுப்பு படிக்கும் மாணவிகளுக்கு இலவசச் சைக்கிள்.'
        },
        department: { en: 'School Education Department', ta: 'பள்ளிக் கல்வித் துறை' },
        benefitAmount: 'Free Bicycle',
        benefitTags: ['educationTag'],
        icon: '🚲',
        eligibility: {
            ageMin: 15, ageMax: 18,
            incomeMax: 'above5L',
            education: ['higherSecondary'],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Studying in 11th standard in government school', ta: 'அரசுப் பள்ளியில் 11ஆம் வகுப்பு படிப்பவர்' },
            ]
        },
        requiredDocuments: [
            { en: 'School ID Card', ta: 'பள்ளி அடையாள அட்டை' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-018',
        name: { en: 'Women Skill Training Programme', ta: 'பெண்கள் திறன் பயிற்சி திட்டம்' },
        shortName: { en: 'Skill Training', ta: 'திறன் பயிற்சி' },
        description: {
            en: 'Free skill development training for women in tailoring, computer skills, beautician courses, and other trades.',
            ta: 'தையல், கணினிப் திறன், அழகு நிலைய படிப்பு & இதர தொழில்களில் பெண்களுக்கு இலவச திறன் மேம்பாட்டுப் பயிற்சி.'
        },
        department: { en: 'Labour and Employment Department', ta: 'தொழிலாளர் & வேலைவாய்ப்புத் துறை' },
        benefitAmount: 'Free Training + Stipend',
        benefitTags: ['skill', 'employment_tag'],
        icon: '🛠️',
        eligibility: {
            ageMin: 18, ageMax: 45,
            incomeMax: '3LTo5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            rules: [
                { en: 'Woman aged 18-45', ta: '18-45 வயது பெண்' },
                { en: 'Must not be currently employed in government', ta: 'தற்போது அரசு வேலையில் இருக்கக்கூடாது' },
            ]
        },
        requiredDocuments: [
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Educational Certificate', ta: 'கல்விச் சான்றிதழ்' },
            { en: 'Photo', ta: 'புகைப்படம்' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-019',
        name: { en: 'Amma Two-Wheeler Scheme', ta: 'அம்மா இரு சக்கர வாகனத் திட்டம்' },
        shortName: { en: 'Amma Two-Wheeler', ta: 'அம்மா இரு சக்கர வாகனம்' },
        description: {
            en: '50% subsidy on purchase of two-wheelers for working women to support their commute to work.',
            ta: 'வேலை செய்யும் பெண்களுக்கு பணிக்குப் பயணிக்க இரு சக்கர வாகனம் வாங்க 50% மானியம்.'
        },
        department: { en: 'Social Welfare Department', ta: 'சமூக நலத்துறை' },
        benefitAmount: '50% Subsidy (up to ₹25,000)',
        benefitTags: ['cash', 'employment_tag'],
        icon: '🛵',
        eligibility: {
            ageMin: 18, ageMax: 45,
            incomeMax: '3LTo5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: [],
            gender: ['female'],
            employmentRequired: ['selfEmployed', 'privateEmployee', 'dailyWage'],
            rules: [
                { en: 'Working woman aged 18-45', ta: '18-45 வயது வேலை செய்யும் பெண்' },
                { en: 'Must have valid driving license', ta: 'செல்லுபடியான ஓட்டுநர் உரிமம் இருக்க வேண்டும்' },
                { en: 'Family income below ₹5,00,000', ta: 'குடும்ப வருமானம் ₹5,00,000க்கு கீழ்' },
            ]
        },
        requiredDocuments: [
            { en: 'Employment Certificate', ta: 'வேலை சான்றிதழ்' },
            { en: 'Driving License', ta: 'ஓட்டுநர் உரிமம்' },
            { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-020',
        name: { en: 'Domestic Violence Assistance Scheme', ta: 'குடும்ப வன்முறை உதவித் திட்டம்' },
        shortName: { en: 'DV Assistance', ta: 'குடும்ப வன்முறை உதவி' },
        description: {
            en: 'Legal aid, counseling, shelter, and financial assistance for women affected by domestic violence.',
            ta: 'குடும்ப வன்முறையால் பாதிக்கப்பட்ட பெண்களுக்கு சட்ட உதவி, ஆலோசனை, தங்குமிடம் & நிதி உதவி.'
        },
        department: { en: 'Social Welfare Department', ta: 'சமூக நலத்துறை' },
        benefitAmount: 'Legal Aid + Shelter + ₹10,000',
        benefitTags: ['cash', 'health'],
        icon: '🛡️',
        eligibility: {
            ageMin: 18, ageMax: 100,
            incomeMax: 'above5L',
            education: [],
            communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'],
            maritalStatus: ['married', 'separated'],
            gender: ['female'],
            rules: [
                { en: 'Woman affected by domestic violence', ta: 'குடும்ப வன்முறையால் பாதிக்கப்பட்ட பெண்' },
                { en: 'Must file complaint at police station or protection officer', ta: 'காவல் நிலையம் அல்லது பாதுகாப்பு அதிகாரியிடம் புகார் செய்ய வேண்டும்' },
            ]
        },
        requiredDocuments: [
            { en: 'FIR Copy / Complaint Copy', ta: 'FIR நகல் / புகார் நகல்' },
            { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
            { en: 'Medical Report (if applicable)', ta: 'மருத்துவ அறிக்கை (பொருந்தினால்)' },
        ],
        applicationUrl: 'https://www.tn.gov.in',
        deadline: '2026-12-31',
        isActive: true,
        createdAt: '2024-01-01',
    },
    {
        id: 'scheme-021',
        name: { en: 'Dr. Muthulakshmi Reddy Inter-Caste Marriage Assistance', ta: 'டாக்டர் முத்துலட்சுமி ரெட்டி சாதி மறுப்புத் திருமண உதவித் திட்டம்' },
        shortName: { en: 'Inter-Caste Marriage Aid', ta: 'சாதி மறுப்புத் திருமண உதவி' },
        description: { en: 'Financial assistance of ₹25,000 for inter-caste marriages to promote social harmony.', ta: 'சமூக நல்லிணக்கத்தை மேம்படுத்த சாதி மறுப்புத் திருமணங்களுக்கு ₹25,000 நிதி உதவி.' },
        department: { en: 'Social Welfare & Women Empowerment', ta: 'சமூக நலம் & பெண்கள் மேம்பாடு' },
        benefitAmount: '₹25,000', benefitTags: ['cash', 'marriage'], icon: '💍',
        eligibility: {
            ageMin: 18, ageMax: 100, incomeMax: '3LTo5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: ['married'], gender: ['female'],
            rules: [{ en: 'Must be an inter-caste marriage', ta: 'சாதி மறுப்புத் திருமணமாக இருக்க வேண்டும்' }, { en: 'Family income below ₹5,00,000', ta: 'குடும்ப வருமானம் ₹5,00,000க்கு கீழ்' }]
        },
        requiredDocuments: [{ en: 'Marriage Certificate', ta: 'திருமணச் சான்றிதழ்' }, { en: 'Community Certificates (Both)', ta: 'சமூகச் சான்றிதழ்கள் (இருவரும்)' }, { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }],
        applicationUrl: 'https://www.tnsocialwelfare.tn.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-022',
        name: { en: 'E.V.R. Maniammaiyar Widow Daughter Marriage Assistance', ta: 'ஈ.வெ.ரா. மணியம்மையார் நினைவு விதவை மகள் திருமண உதவி' },
        shortName: { en: 'Widow Daughter Marriage', ta: 'விதவை மகள் திருமணம்' },
        description: { en: 'Marriage assistance for daughters of widows from economically weaker sections.', ta: 'பொருளாதாரத்தில் நலிவுற்ற விதவைகளின் மகள்களுக்கு திருமண உதவி.' },
        department: { en: 'Social Welfare & Women Empowerment', ta: 'சமூக நலம் & பெண்கள் மேம்பாடு' },
        benefitAmount: '₹25,000', benefitTags: ['cash', 'marriage'], icon: '💐',
        eligibility: {
            ageMin: 18, ageMax: 100, incomeMax: '3LTo5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: ['unmarried'], gender: ['female'],
            rules: [{ en: 'Mother must be a widow', ta: 'தாய் விதவையாக இருக்க வேண்டும்' }, { en: 'Family income below ₹5,00,000', ta: 'குடும்ப வருமானம் ₹5,00,000க்கு கீழ்' }]
        },
        requiredDocuments: [{ en: 'Mother\'s Husband Death Certificate', ta: 'தாயின் கணவர் இறப்புச் சான்றிதழ்' }, { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }],
        applicationUrl: 'https://www.tnsocialwelfare.tn.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-023',
        name: { en: 'Annai Teresa Orphan Girl Marriage Assistance', ta: 'அன்னை தெரசா நினைவு அநாதை பெண்கள் திருமண உதவி' },
        shortName: { en: 'Orphan Marriage Aid', ta: 'அநாதை திருமண உதவி' },
        description: { en: 'Marriage financial assistance for orphan girls who have lost both parents.', ta: 'இரு பெற்றோரையும் இழந்த அநாதை பெண்களுக்கு திருமண நிதி உதவி.' },
        department: { en: 'Social Welfare & Women Empowerment', ta: 'சமூக நலம் & பெண்கள் மேம்பாடு' },
        benefitAmount: '₹25,000', benefitTags: ['cash', 'marriage'], icon: '🌸',
        eligibility: {
            ageMin: 18, ageMax: 100, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: ['unmarried'], gender: ['female'],
            rules: [{ en: 'Must be an orphan (both parents deceased)', ta: 'அநாதையாக இருக்க வேண்டும் (இரு பெற்றோரும் இறந்துள்ளனர்)' }, { en: 'Must be above 18 years', ta: '18 வயதுக்கு மேல் இருக்க வேண்டும்' }]
        },
        requiredDocuments: [{ en: 'Parents\' Death Certificates', ta: 'பெற்றோர் இறப்புச் சான்றிதழ்கள்' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' }],
        applicationUrl: 'https://www.tnsocialwelfare.tn.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-024',
        name: { en: 'Dr. Dharmambal Ammaiyar Widow Remarriage Assistance', ta: 'டாக்டர் தர்மாம்பாள் அம்மையார் நினைவு விதவை மறுமணம் உதவி' },
        shortName: { en: 'Widow Remarriage Aid', ta: 'விதவை மறுமணம் உதவி' },
        description: { en: 'Financial incentive for widow remarriage to encourage social acceptance and support.', ta: 'சமூக ஏற்பு மற்றும் ஆதரவை ஊக்குவிக்க விதவை மறுமணத்திற்கான நிதி ஊக்கம்.' },
        department: { en: 'Social Welfare & Women Empowerment', ta: 'சமூக நலம் & பெண்கள் மேம்பாடு' },
        benefitAmount: '₹25,000', benefitTags: ['cash', 'marriage'], icon: '💞',
        eligibility: {
            ageMin: 18, ageMax: 100, incomeMax: '3LTo5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: ['widow'], gender: ['female'],
            rules: [{ en: 'Must be a widow remarrying', ta: 'விதவை மறுமணம் செய்ய வேண்டும்' }, { en: 'Family income below ₹5,00,000', ta: 'குடும்ப வருமானம் ₹5,00,000க்கு கீழ்' }]
        },
        requiredDocuments: [{ en: 'First Husband\'s Death Certificate', ta: 'முதல் கணவரின் இறப்புச் சான்றிதழ்' }, { en: 'Remarriage Certificate', ta: 'மறுமணச் சான்றிதழ்' }, { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' }],
        applicationUrl: 'https://www.tnsocialwelfare.tn.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-025',
        name: { en: 'Kalaignar Magalir Urimai Thittam', ta: 'கலைஞர் மகளிர் உரிமைத் திட்டம்' },
        shortName: { en: 'Magalir Urimai', ta: 'மகளிர் உரிமை' },
        description: { en: 'Monthly assistance of ₹1,000 to women heads of households for economic empowerment and financial independence.', ta: 'பொருளாதார வலிமை மற்றும் நிதி சுதந்திரத்திற்காக குடும்பத் தலைவியாக உள்ள பெண்களுக்கு மாதம் ₹1,000 உதவி.' },
        department: { en: 'Social Welfare Department', ta: 'சமூக நலத்துறை' },
        benefitAmount: '₹1,000/month', benefitTags: ['cash'], icon: '👩‍👧‍👦',
        eligibility: {
            ageMin: 21, ageMax: 100, incomeMax: '3LTo5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Woman head of household', ta: 'குடும்பத் தலைவியாக உள்ள பெண்' }, { en: 'Must be a Tamil Nadu resident', ta: 'தமிழ்நாட்டில் வசிக்க வேண்டும்' }, { en: 'Family income criteria applicable', ta: 'குடும்ப வருமான அளவுகோல் பொருந்தும்' }]
        },
        requiredDocuments: [{ en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Ration Card', ta: 'ரேஷன் கார்டு' }, { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' }],
        applicationUrl: 'https://www.tn.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-06-01',
    },
    {
        id: 'scheme-026',
        name: { en: 'Mahalir Thittam (SHG Programme)', ta: 'மகளிர் திட்டம் (சுய உதவிக் குழு திட்டம்)' },
        shortName: { en: 'Mahalir Thittam', ta: 'மகளிர் திட்டம்' },
        description: { en: 'Formation and strengthening of women Self-Help Groups for economic empowerment through micro-enterprises and savings.', ta: 'நுண்தொழில் மற்றும் சேமிப்பு மூலம் பொருளாதார வலிமைக்காக பெண்கள் சுய உதவிக் குழுக்களை உருவாக்குதல் மற்றும் வலுப்படுத்துதல்.' },
        department: { en: 'TN Corporation for Development of Women', ta: 'தமிழ்நாடு பெண்கள் மேம்பாட்டுக் கழகம்' },
        benefitAmount: 'SHG Support + Training', benefitTags: ['skill', 'employment_tag', 'loan'], icon: '👭',
        eligibility: {
            ageMin: 18, ageMax: 65, incomeMax: '2LTo3L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Women aged 18-65', ta: '18-65 வயது பெண்கள்' }, { en: 'Willingness to form/join SHG', ta: 'சுய உதவிக் குழு அமைக்க/சேர விருப்பம்' }]
        },
        requiredDocuments: [{ en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Photo', ta: 'புகைப்படம்' }, { en: 'Bank Account', ta: 'வங்கிக் கணக்கு' }],
        applicationUrl: 'https://www.tn.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-027',
        name: { en: 'Sathiyavani Muthu Free Sewing Machine Scheme', ta: 'சத்தியவாணி முத்து நினைவு இலவச தையல் இயந்திரத் திட்டம்' },
        shortName: { en: 'Sathiyavani Sewing Machine', ta: 'சத்தியவாணி தையல் இயந்திரம்' },
        description: { en: 'Free sewing machines for destitute widows and deserted women for self-employment.', ta: 'சுய வேலைவாய்ப்புக்காக நிர்க்கதியான விதவைகள் மற்றும் கைவிடப்பட்ட பெண்களுக்கு இலவச தையல் இயந்திரங்கள்.' },
        department: { en: 'Social Welfare Department', ta: 'சமூக நலத்துறை' },
        benefitAmount: 'Free Sewing Machine', benefitTags: ['skill', 'employment_tag'], icon: '🪡',
        eligibility: {
            ageMin: 18, ageMax: 60, incomeMax: '1LTo2L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: ['widow', 'divorced', 'separated'], gender: ['female'],
            rules: [{ en: 'Destitute widow or deserted woman', ta: 'நிர்க்கதியான விதவை அல்லது கைவிடப்பட்ட பெண்' }, { en: 'Income below ₹2,00,000', ta: 'வருமானம் ₹2,00,000க்கு கீழ்' }]
        },
        requiredDocuments: [{ en: 'Death Certificate / Divorce Decree', ta: 'இறப்புச் சான்றிதழ் / விவாகரத்து ஆணை' }, { en: 'Income Certificate', ta: 'வருமானச் சான்றிதழ்' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }],
        applicationUrl: 'https://www.tn.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    // ─── Central Government Schemes ─────────────
    {
        id: 'scheme-028',
        name: { en: 'Beti Bachao Beti Padhao', ta: 'பெண்ணைக் காப்போம் பெண்ணைப் படிக்க வைப்போம்' },
        shortName: { en: 'Beti Bachao', ta: 'பெண்ணைக் காப்போம்' },
        description: { en: 'National scheme to address declining child sex ratio, promote girl child survival, education, and protection.', ta: 'குழந்தை பால் விகிதம் குறைவதை எதிர்கொள்ள, பெண் குழந்தை உயிர்வாழ்வு, கல்வி, பாதுகாப்பை மேம்படுத்தும் தேசிய திட்டம்.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: 'Awareness + Support', benefitTags: ['educationTag', 'health'], icon: '👧',
        eligibility: {
            ageMin: 0, ageMax: 18, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Girl child aged 0-18', ta: '0-18 வயது பெண் குழந்தை' }, { en: 'Available across India', ta: 'இந்தியா முழுவதும் கிடைக்கும்' }]
        },
        requiredDocuments: [{ en: 'Birth Certificate', ta: 'பிறப்புச் சான்றிதழ்' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }],
        applicationUrl: 'https://wcd.nic.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-029',
        name: { en: 'Pradhan Mantri Ujjwala Yojana', ta: 'பிரதமர் உஜ்வலா யோஜனா' },
        shortName: { en: 'Ujjwala Yojana', ta: 'உஜ்வலா யோஜனா' },
        description: { en: 'Free LPG connections for women from BPL families to reduce health hazards from cooking with unclean fuel.', ta: 'மாசுபடுத்தும் எரிபொருளால் சமையல் செய்வதன் சுகாதார ஆபத்தைக் குறைக்க BPL குடும்பங்களின் பெண்களுக்கு இலவச LPG இணைப்புகள்.' },
        department: { en: 'Ministry of Petroleum & Natural Gas', ta: 'பெட்ரோலியம் & இயற்கை எரிவாயு அமைச்சகம்' },
        benefitAmount: 'Free LPG Connection + ₹1,600', benefitTags: ['cash', 'health'], icon: '🔥',
        eligibility: {
            ageMin: 18, ageMax: 100, incomeMax: '1LTo2L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Woman from BPL family', ta: 'BPL குடும்பத்தைச் சேர்ந்த பெண்' }, { en: 'No existing LPG connection', ta: 'தற்போது LPG இணைப்பு இல்லாதவர்' }]
        },
        requiredDocuments: [{ en: 'BPL Card / Ration Card', ta: 'BPL கார்டு / ரேஷன் கார்டு' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' }],
        applicationUrl: 'https://pmuy.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-030',
        name: { en: 'Stand-Up India', ta: 'ஸ்டாண்ட் அப் இந்தியா' },
        shortName: { en: 'Stand-Up India', ta: 'ஸ்டாண்ட் அப் இந்தியா' },
        description: { en: 'Bank loans between ₹10 lakh to ₹1 crore for women entrepreneurs to set up greenfield enterprises.', ta: 'புதிய தொழில்களை தொடங்க பெண் தொழில்முனைவோருக்கு ₹10 லட்சம் முதல் ₹1 கோடி வரை வங்கிக் கடன்.' },
        department: { en: 'Ministry of Finance', ta: 'நிதி அமைச்சகம்' },
        benefitAmount: '₹10L - ₹1Cr Loan', benefitTags: ['loan', 'employment_tag'], icon: '🏭',
        eligibility: {
            ageMin: 18, ageMax: 65, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Woman entrepreneur setting up new enterprise', ta: 'புதிய தொழில் தொடங்கும் பெண் தொழில்முனைவோர்' }, { en: 'Must be first-time borrower', ta: 'முதல் முறை கடன் பெறுபவராக இருக்க வேண்டும்' }]
        },
        requiredDocuments: [{ en: 'Business Plan', ta: 'தொழில் திட்டம்' }, { en: 'ID Proof', ta: 'அடையாளச் சான்று' }, { en: 'Address Proof', ta: 'முகவரிச் சான்று' }, { en: 'Bank Statements', ta: 'வங்கி அறிக்கைகள்' }],
        applicationUrl: 'https://www.standupmitra.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-031',
        name: { en: 'Mudra Yojana (Women Priority)', ta: 'முத்ரா யோஜனா (பெண்கள் முன்னுரிமை)' },
        shortName: { en: 'Mudra Loan', ta: 'முத்ரா கடன்' },
        description: { en: 'Micro-loans up to ₹20 lakh for women to start or expand small businesses without collateral.', ta: 'பிணையம் இல்லாமல் சிறு தொழில்களை தொடங்க அல்லது விரிவாக்க பெண்களுக்கு ₹20 லட்சம் வரை நுண்கடன்.' },
        department: { en: 'Ministry of Finance', ta: 'நிதி அமைச்சகம்' },
        benefitAmount: 'Up to ₹20 Lakh', benefitTags: ['loan', 'employment_tag'], icon: '💳',
        eligibility: {
            ageMin: 18, ageMax: 65, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Woman with a business plan', ta: 'தொழில் திட்டம் உள்ள பெண்' }, { en: 'No collateral required', ta: 'பிணையம் தேவையில்லை' }]
        },
        requiredDocuments: [{ en: 'Business Plan', ta: 'தொழில் திட்டம்' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'PAN Card', ta: 'PAN அட்டை' }],
        applicationUrl: 'https://www.mudra.org.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-032',
        name: { en: 'Janani Suraksha Yojana', ta: 'ஜனனி சுரக்ஷா யோஜனா' },
        shortName: { en: 'Janani Suraksha', ta: 'ஜனனி சுரக்ஷா' },
        description: { en: 'Cash incentive for institutional delivery to reduce maternal and neo-natal mortality.', ta: 'தாய்-குழந்தை இறப்பு விகிதத்தை குறைக்க நிறுவன பிரசவத்திற்கான பண ஊக்கத்தொகை.' },
        department: { en: 'Ministry of Health & Family Welfare', ta: 'சுகாதார & குடும்ப நல அமைச்சகம்' },
        benefitAmount: '₹1,400 (Rural) / ₹1,000 (Urban)', benefitTags: ['cash', 'health'], icon: '🏥',
        eligibility: {
            ageMin: 19, ageMax: 45, incomeMax: '1LTo2L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: ['married'], gender: ['female'],
            rules: [{ en: 'Pregnant woman from BPL family', ta: 'BPL குடும்பத்தைச் சேர்ந்த கர்ப்பிணி' }, { en: 'Delivery at government/accredited hospital', ta: 'அரசு/அங்கீகரிக்கப்பட்ட மருத்துவமனையில் பிரசவம்' }]
        },
        requiredDocuments: [{ en: 'JSY Card', ta: 'JSY அட்டை' }, { en: 'BPL Card', ta: 'BPL அட்டை' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }],
        applicationUrl: 'https://nhm.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-033',
        name: { en: 'Sukanya Samriddhi Yojana', ta: 'சுகன்யா சம்ரிதி யோஜனா' },
        shortName: { en: 'Sukanya Samriddhi', ta: 'சுகன்யா சம்ரிதி' },
        description: { en: 'Government-backed savings scheme for girl child with high interest rate and tax benefits. Matures at age 21.', ta: 'அதிக வட்டி விகிதம் மற்றும் வரி சலுகைகளுடன் பெண் குழந்தைக்கான அரசு ஆதரவு சேமிப்பு திட்டம். 21 வயதில் முதிர்வு.' },
        department: { en: 'Ministry of Finance', ta: 'நிதி அமைச்சகம்' },
        benefitAmount: '8.2% Interest + Tax Free', benefitTags: ['cash', 'educationTag'], icon: '🏦',
        eligibility: {
            ageMin: 0, ageMax: 10, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Girl child below 10 years', ta: '10 வயதுக்குட்பட்ட பெண் குழந்தை' }, { en: 'Maximum 2 accounts per family', ta: 'ஒரு குடும்பத்திற்கு அதிகபட்சம் 2 கணக்குகள்' }]
        },
        requiredDocuments: [{ en: 'Birth Certificate', ta: 'பிறப்புச் சான்றிதழ்' }, { en: 'Parent\'s ID Proof', ta: 'பெற்றோர் அடையாளச் சான்று' }, { en: 'Address Proof', ta: 'முகவரிச் சான்று' }],
        applicationUrl: 'https://www.india.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-034',
        name: { en: 'One Stop Centre Scheme (Sakhi)', ta: 'ஒன் ஸ்டாப் சென்டர் திட்டம் (சகி)' },
        shortName: { en: 'One Stop Centre', ta: 'ஒன் ஸ்டாப் சென்டர்' },
        description: { en: 'Integrated support centre for women affected by violence including shelter, legal aid, counseling, and medical assistance.', ta: 'வன்முறையால் பாதிக்கப்பட்ட பெண்களுக்கு தங்குமிடம், சட்ட உதவி, ஆலோசனை, மருத்துவ உதவி உள்ளிட்ட ஒருங்கிணைந்த ஆதரவு மையம்.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: 'Free Support Services', benefitTags: ['health'], icon: '🏠',
        eligibility: {
            ageMin: 0, ageMax: 100, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Any woman affected by violence', ta: 'வன்முறையால் பாதிக்கப்பட்ட எந்தப் பெண்ணும்' }, { en: 'No documentation required for emergency', ta: 'அவசரத்திற்கு ஆவணங்கள் தேவையில்லை' }]
        },
        requiredDocuments: [{ en: 'Any ID Proof (optional)', ta: 'ஏதேனும் அடையாளச் சான்று (விருப்பம்)' }],
        applicationUrl: 'https://wcd.nic.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-035',
        name: { en: 'Support to Training & Employment Programme (STEP)', ta: 'பயிற்சி & வேலைவாய்ப்பு ஆதரவு திட்டம் (STEP)' },
        shortName: { en: 'STEP Programme', ta: 'STEP திட்டம்' },
        description: { en: 'Vocational training for women in traditional sectors like agriculture, handlooms, handicrafts, and food processing.', ta: 'விவசாயம், கைத்தறி, கைவினைப்பொருள்கள் மற்றும் உணவு பதப்படுத்துதல் போன்ற பாரம்பரியத் துறைகளில் பெண்களுக்கு தொழிற்பயிற்சி.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: 'Free Vocational Training', benefitTags: ['skill', 'employment_tag'], icon: '🎯',
        eligibility: {
            ageMin: 16, ageMax: 60, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Women aged 16 and above', ta: '16 வயது மற்றும் அதற்கு மேற்பட்ட பெண்கள்' }, { en: 'Priority for marginalized women', ta: 'ஓரங்கட்டப்பட்ட பெண்களுக்கு முன்னுரிமை' }]
        },
        requiredDocuments: [{ en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Educational Certificate', ta: 'கல்விச் சான்றிதழ்' }],
        applicationUrl: 'https://wcd.nic.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-036',
        name: { en: 'Pradhan Mantri Matru Vandana Yojana', ta: 'பிரதமர் மகப்பேறு வந்தனா யோஜனா' },
        shortName: { en: 'Matru Vandana', ta: 'மகப்பேறு வந்தனா' },
        description: { en: 'Cash benefit of ₹5,000 in three installments to pregnant and lactating mothers for first live birth.', ta: 'முதல் உயிர்ப் பிறப்புக்கான கர்ப்பிணி மற்றும் பாலூட்டும் தாய்மார்களுக்கு மூன்று தவணைகளில் ₹5,000 பண உதவி.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: '₹5,000', benefitTags: ['cash', 'health'], icon: '🤱',
        eligibility: {
            ageMin: 19, ageMax: 45, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: ['married'], gender: ['female'],
            rules: [{ en: 'Pregnant woman for first live birth', ta: 'முதல் உயிர்ப் பிறப்புக்கான கர்ப்பிணி' }, { en: 'Must register at Anganwadi/hospital', ta: 'அங்கன்வாடி/மருத்துவமனையில் பதிவு செய்ய வேண்டும்' }]
        },
        requiredDocuments: [{ en: 'MCP Card', ta: 'MCP அட்டை' }, { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Bank Passbook', ta: 'வங்கி பாஸ்புக்' }],
        applicationUrl: 'https://wcd.nic.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-037',
        name: { en: 'Swadhar Greh', ta: 'ஸ்வதார் க்ரே' },
        shortName: { en: 'Swadhar Greh', ta: 'ஸ்வதார் க்ரே' },
        description: { en: 'Shelter, food, clothing, and rehabilitation for women in difficult circumstances including victims of trafficking.', ta: 'கடத்தல் பாதிப்பாளர்கள் உட்பட கடினமான சூழ்நிலையில் உள்ள பெண்களுக்கு தங்குமிடம், உணவு, உடை மற்றும் மறுவாழ்வு.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: 'Shelter + Rehabilitation', benefitTags: ['housing', 'health'], icon: '🏡',
        eligibility: {
            ageMin: 18, ageMax: 100, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Women in difficult circumstances', ta: 'கடினமான சூழ்நிலையில் உள்ள பெண்கள்' }, { en: 'Victims of domestic violence, trafficking, or disasters', ta: 'குடும்ப வன்முறை, கடத்தல் அல்லது பேரிடர் பாதிப்பாளர்கள்' }]
        },
        requiredDocuments: [{ en: 'Any ID Proof', ta: 'ஏதேனும் அடையாளச் சான்று' }],
        applicationUrl: 'https://wcd.nic.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-038',
        name: { en: 'Mahila E-Haat', ta: 'மகிளா இ-ஹாட்' },
        shortName: { en: 'Mahila E-Haat', ta: 'மகிளா இ-ஹாட்' },
        description: { en: 'Online marketing platform for women entrepreneurs and SHGs to sell products directly to customers.', ta: 'பெண் தொழில்முனைவோர் மற்றும் சுய உதவிக் குழுக்கள் தங்கள் பொருட்களை நேரடியாக வாடிக்கையாளர்களுக்கு விற்க ஆன்லைன் சந்தை தளம்.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: 'Free Online Platform', benefitTags: ['employment_tag', 'skill'], icon: '🛒',
        eligibility: {
            ageMin: 18, ageMax: 65, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Women entrepreneurs or SHG members', ta: 'பெண் தொழில்முனைவோர் அல்லது சுய உதவிக் குழு உறுப்பினர்கள்' }, { en: 'Must have products to sell', ta: 'விற்பனைக்கு பொருட்கள் இருக்க வேண்டும்' }]
        },
        requiredDocuments: [{ en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Product Photos', ta: 'பொருள் புகைப்படங்கள்' }, { en: 'Bank Account', ta: 'வங்கிக் கணக்கு' }],
        applicationUrl: 'https://mahilaehaat-rmk.gov.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-039',
        name: { en: 'Nirbhaya Fund Schemes', ta: 'நிர்பயா நிதி திட்டங்கள்' },
        shortName: { en: 'Nirbhaya Fund', ta: 'நிர்பயா நிதி' },
        description: { en: 'Fund for projects related to women safety including emergency helplines, safe transport, and surveillance.', ta: 'அவசர உதவி எண்கள், பாதுகாப்பான போக்குவரத்து மற்றும் கண்காணிப்பு உள்ளிட்ட பெண்கள் பாதுகாப்பு தொடர்பான திட்டங்களுக்கான நிதி.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: 'Safety Services', benefitTags: ['health'], icon: '🛡️',
        eligibility: {
            ageMin: 0, ageMax: 100, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'All women across India', ta: 'இந்தியா முழுவதும் உள்ள அனைத்து பெண்கள்' }, { en: 'Dial 181 for Women Helpline', ta: 'பெண்கள் உதவி எண் 181 அழைக்க' }]
        },
        requiredDocuments: [],
        applicationUrl: 'https://wcd.nic.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
    {
        id: 'scheme-040',
        name: { en: 'Kishori Shakti Yojana', ta: 'கிஷோரி சக்தி யோஜனா' },
        shortName: { en: 'Kishori Shakti', ta: 'கிஷோரி சக்தி' },
        description: { en: 'Nutrition, health education, and life skills training for adolescent girls aged 11-18.', ta: '11-18 வயது இளம்பெண்களுக்கு ஊட்டச்சத்து, சுகாதாரக் கல்வி மற்றும் வாழ்க்கைத் திறன் பயிற்சி.' },
        department: { en: 'Ministry of Women & Child Development', ta: 'பெண்கள் & குழந்தை மேம்பாட்டு அமைச்சகம்' },
        benefitAmount: 'Nutrition + Training', benefitTags: ['nutrition', 'health', 'skill'], icon: '🌱',
        eligibility: {
            ageMin: 11, ageMax: 18, incomeMax: 'above5L', education: [], communities: ['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'], maritalStatus: [], gender: ['female'],
            rules: [{ en: 'Adolescent girl aged 11-18', ta: '11-18 வயது இளம்பெண்' }, { en: 'Registered at Anganwadi centre', ta: 'அங்கன்வாடி மையத்தில் பதிவு' }]
        },
        requiredDocuments: [{ en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' }, { en: 'Age Proof', ta: 'வயது சான்று' }],
        applicationUrl: 'https://wcd.nic.in', deadline: '2026-12-31', isActive: true, createdAt: '2024-01-01',
    },
];

// TN Districts data
export const tnDistricts = [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore',
    'Dharmapuri', 'Dindigul', 'Erode', 'Kallakurichi', 'Kancheepuram',
    'Karur', 'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam',
    'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai', 'Ramanathapuram',
    'Ranipet', 'Salem', 'Sivaganga', 'Tenkasi', 'Thanjavur',
    'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 'Tirupathur',
    'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore',
    'Viluppuram', 'Virudhunagar', 'Kallakurichi',
];

export const tnDistrictsTamil = [
    'அரியலூர்', 'செங்கல்பட்டு', 'சென்னை', 'கோயம்புத்தூர்', 'கடலூர்',
    'தர்மபுரி', 'திண்டுக்கல்', 'ஈரோடு', 'கள்ளக்குறிச்சி', 'காஞ்சிபுரம்',
    'கரூர்', 'கிருஷ்ணகிரி', 'மதுரை', 'மயிலாடுதுறை', 'நாகப்பட்டினம்',
    'நாமக்கல்', 'நீலகிரி', 'பெரம்பலூர்', 'புதுக்கோட்டை', 'ராமநாதபுரம்',
    'ராணிப்பேட்டை', 'சேலம்', 'சிவகங்கை', 'தென்காசி', 'தஞ்சாவூர்',
    'தேனி', 'தூத்துக்குடி', 'திருச்சிராப்பள்ளி', 'திருநெல்வேலி', 'திருப்பத்தூர்',
    'திருப்பூர்', 'திருவள்ளூர்', 'திருவண்ணாமலை', 'திருவாரூர்', 'வேலூர்',
    'விழுப்புரம்', 'விருதுநகர்', 'கள்ளக்குறிச்சி',
];

export default schemes;
