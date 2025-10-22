export interface HealthTopic {
  id: string;
  name: string;
  contentKey: string;
  htmlContent: string;
}

export const healthTopics: HealthTopic[] = [
  {
    "id": "default",
    "name": "Main Longevity Hub (Default)",
    "contentKey": "default",
    "htmlContent": "<ul class=\"root\"><li>🎯 **Central Goal:** Maximum Healthspan & Longevity</li><li>🥗 **Nutrition & Diet** (The Healthy Plate)<ul><li>Vegetables (Daily intake goals, Fiber focus)</li><li>Proteins (Lean sources, Plant-based options)</li><li>Healthy Fats (Omega-3s, Avocados, Nuts)</li><li>Meal Timing (Intermittent Fasting, Dinner timing)</li></ul></li><li>🏃 **Exercise & Movement**<ul><li>Cardiovascular (150 min moderate/week)</li><li>Strength Training (2-3 sessions/week)</li><li>Flexibility & Balance (Yoga, Stretching)</li></ul></li><li>🧘 **Mental & Emotional Health**<ul><li>Stress Management (Mindfulness, Meditation)</li><li>Social Connection (Community, Relationships)</li><li>Cognitive Health (Learning new skills)</li></ul></li></ul>"
  },
  {
    "id": "colon-health",
    "name": "Colon Cancer",
    "contentKey": "colon-health",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Colon Cancer**</li><li class=\"focus-node\">To solve this issue, prioritize the following:</li><li><span class=\"focus-category\">✅ Vegetables & Greens</span><ul><li>Broccoli, cauliflower, cabbage, kale, spinach (Cruciferous!)</li></ul></li><li><span class=\"focus-category\">✅ Whole Grains & Legumes</span><ul><li>Oats, brown rice, barley, quinoa (High Fiber)</li><li>Beans, lentils, chickpeas</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>Vitamin D3 (1000–2000 IU/day), Calcium, Folate, etc.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>Processed & red meats, Alcohol, Sugary drinks, Smoking (ABSOLUTELY AVOID)</li></ul></li></ul>"
  },
  {
    "id": "general-cancer",
    "name": "General Cancer Prevention",
    "contentKey": "general-cancer",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: General Cancer Prevention (Universal Strategy)**</li><li class=\"focus-node\">Goal: Minimize chronic inflammation and cell mutation risks.</li><li><span class=\"focus-category\">✅ Diet Priority (Plant-Heavy)</span><ul><li>**Antioxidants:** High intake of colorful fruits and vegetables (berries, citrus).</li><li>**Fiber:** Whole grains, legumes, and seeds (aids gut health and toxin clearance).</li></ul></li><li><span class=\"focus-category\">🏃 Lifestyle & Weight Management</span><ul><li>**Maintain Healthy Weight:** Especially critical for many cancer types.</li><li>**Physical Activity:** Aim for at least 150 mins moderate activity per week.</li></ul></li><li><span class=\"focus-category\">🔬 Preventative & Screening</span><ul><li>**Vaccinations:** Ensure HPV vaccination (Cervical, Oral, Anal cancers).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Tobacco Products:** Any form is the #1 preventable cause.</li><li>**Alcohol:** Limit to 1 drink/day for women, 2 for men (preferably none).</li></ul></li></ul>"
  },
  {
    "id": "breast-cancer",
    "name": "Breast Cancer Prevention & Screening",
    "contentKey": "breast-cancer",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Breast Cancer Prevention & Screening**</li><li class=\"focus-node\">Goal: Manage hormonal and lifestyle risk factors.</li><li><span class=\"focus-category\">🔬 Screening & Awareness</span><ul><li>**Mammogram:** Annual screening generally starting at age 40-50 (discuss with doctor).</li><li>**Self-Awareness:** Know the normal look and feel of your breasts; report changes immediately.</li></ul></li><li><span class=\"focus-category\">🏃 Lifestyle & Weight</span><ul><li>**Maintain Healthy Weight:** Especially crucial after menopause.</li><li>**Exercise:** 150 mins moderate activity per week.</li></ul></li><li><span class=\"focus-category\">✅ Diet Support</span><ul><li>**Fiber:** High intake from whole grains/legumes to help manage estrogen levels.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Alcohol:** Even small amounts increase risk; limit intake significantly.</li><li>**Saturated Fats:** High intake may contribute to higher estrogen levels.</li></ul></li></ul>"
  },
  {
    "id": "lung-cancer",
    "name": "Lung Cancer Prevention & Screening",
    "contentKey": "lung-cancer",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Lung Cancer Prevention & Screening**</li><li class=\"focus-node\">Goal: Eliminate exposure to carcinogens and detect early.</li><li><span class=\"focus-category\">🚫 The Overwhelming Priority</span><ul><li class=\"limit-avoid\">**ABSOLUTELY AVOID TOBACCO (Smoking/Vaping):** This is the single most effective action.</li><li class=\"limit-avoid\">**Avoid Secondhand Smoke:** Protect your environment and others.</li></ul></li><li><span class=\"focus-category\">🔬 Screening (For High Risk Only)</span><ul><li>**Low-Dose CT (LDCT):** Annual screening for people aged 50-80 with a 20 pack-year smoking history who currently smoke or quit within the last 15 years.</li></ul></li><li><span class=\"focus-category\">✅ Diet Support</span><ul><li>**Carotenoids:** Foods high in beta-carotene (carrots, sweet potatoes).</li></ul></li><li class=\"limit-avoid\">🚫 **Avoid Supplements**<ul><li>High-dose **Beta-Carotene supplements** are linked to increased risk in smokers; stick to food sources.</li></ul></li></ul>"
  },
  {
    "id": "skin-cancer",
    "name": "Skin Cancer (Melanoma) Prevention",
    "contentKey": "skin-cancer",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Skin Cancer (Melanoma) Prevention**</li><li class=\"focus-node\">Goal: Minimize UV exposure and monitor skin for changes.</li><li><span class=\"focus-category\">☀️ UV Protection Protocol</span><ul><li>**Sunscreen:** Broad-spectrum SPF 30+ applied liberally every 2 hours when outdoors.</li><li>**Cover Up:** Wear wide-brimmed hats and UV-protective clothing.</li></ul></li><li><span class=\"focus-category\">🔬 Screening & Awareness</span><ul><li>**Monthly Self-Check:** Use the ABCDE rule (Asymmetry, Border, Color, Diameter, Evolving).</li><li>**Annual Dermatologist Check:** Necessary, especially if you have many moles or a family history.</li></ul></li><li><span class=\"focus-category\">✅ Diet Support (DNA Protection)</span><ul><li>**Antioxidants:** Lycopene (tomatoes) and carotenoids.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Tanning Beds/Lamps:** Classified as a known carcinogen (ABSOLUTELY AVOID).</li><li>**Sunburns:** Even one major burn significantly increases lifetime risk.</li></ul></li></ul>"
  },
  {
    "id": "cholesterol-reduction",
    "name": "High Cholesterol",
    "contentKey": "high-cholesterol",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Lower High Cholesterol**</li><li class=\"focus-node\">Action plan for managing LDL and boosting HDL:</li><li><span class=\"focus-category\">✅ Diet Priority (Soluble Fiber & Omega-3)</span><ul><li>**Oats and Barley:** High in soluble fiber to block cholesterol absorption.</li><li>**Legumes:** Beans and lentils for soluble fiber.</li><li>**Fatty Fish:** Salmon, mackerel, herring (2x per week).</li></ul></li><li><span class=\"focus-category\">🏃 Exercise</span><ul><li>**Aerobic Exercise:** Aim for 30-60 mins of brisk walking or jogging, 5 times/week. (Critical for raising HDL)</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Trans Fats:** Processed foods, fried items. (Severe LDL raise)</li><li>**Saturated Fats:** High-fat red meat, whole milk dairy, butter. (Reduce intake)</li></ul></li></ul>"
  },
  {
    "id": "cardiovascular",
    "name": "Cardiovascular disease (e.g., atherosclerosis)",
    "contentKey": "cardiovascular",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Cardiovascular Disease (Atherosclerosis)**</li><li class=\"focus-node\">Goal: Improve vascular elasticity and prevent plaque formation.</li><li><span class=\"focus-category\">✅ Diet Priority (DASH/Mediterranean)</span><ul><li>**Fruits & Veggies:** Abundant intake, focus on leafy greens (Nitrates for nitric oxide).</li><li>**Fats:** Prioritize **Olive Oil** and **Omega-3s** (from fish/flax/chia).</li></ul></li><li><span class=\"focus-category\">🏃 Lifestyle & Exercise</span><ul><li>**Endurance:** 150 minutes/week of moderate-intensity cardio (brisk walk, cycling).</li><li>**Stress Reduction:** Crucial for lowering chronic cortisol which impacts blood pressure.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Fish Oil (EPA/DHA):** 1-4 g/day for triglyceride and inflammation reduction.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Sodium:** Target < 1500 mg/day (read labels!).</li><li>**Sugary Beverages & Refined Carbs:** Contributes to inflammation and weight gain.</li></ul></li></ul>"
  },
  {
    "id": "hypertension",
    "name": "Hypertension (high blood pressure)",
    "contentKey": "hypertension",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Hypertension (High Blood Pressure)**</li><li class=\"focus-node\">Goal: Sustain systolic below 120 mmHg and diastolic below 80 mmHg.</li><li><span class=\"focus-category\">✅ Diet Priority (DASH Diet)</span><ul><li>**Potassium-Rich Foods:** Bananas, spinach, beans, avocados, sweet potatoes.</li><li>**Magnesium:** Nuts, seeds, whole grains.</li></ul></li><li><span class=\"focus-category\">🏃 Lifestyle & Exercise</span><ul><li>**Cardio:** 30 minutes of aerobic exercise most days.</li><li>**Weight Management:** Reducing body weight significantly lowers blood pressure.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Magnesium:** 300-500 mg/day.</li><li>**Beetroot Juice:** High in nitrates.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Sodium:** Strictly monitor and restrict.</li><li>**Alcohol:** Limit to 1 drink/day for women, 2 for men (or less).</li></ul></li></ul>"
  },
  {
    "id": "type2-diabetes",
    "name": "Type 2 diabetes",
    "contentKey": "type2-diabetes",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Type 2 Diabetes**</li><li class=\"focus-node\">Goal: Optimize blood glucose, HBA1c, and insulin sensitivity.</li><li><span class=\"focus-category\">✅ Diet Priority (Low Glycemic Load)</span><ul><li>**Fiber:** High intake from non-starchy vegetables.</li><li>**Lean Protein:** Chicken, fish, tofu, legumes (helps stabilize blood sugar).</li><li>**Cinnamon:** May help improve insulin sensitivity.</li></ul></li><li><span class=\"focus-category\">🏃 Exercise & Weight</span><ul><li>**Resistance Training:** Essential for building muscle, which improves glucose uptake.</li><li>**Timing:** Exercise 30 minutes after meals to utilize glucose spike.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Chromium Picolinate:** May enhance insulin action.</li><li>**Berberine:** Can improve glucose metabolism (similar to Metformin).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Sugary Drinks:** Soda, fruit juices (cause immediate glucose spikes).</li><li>**Refined White Carbs:** White bread, pasta, white rice.</li></ul></li></ul>"
  },
  {
    "id": "alzheimers",
    "name": "Alzheimer's disease and other dementias",
    "contentKey": "alzheimers",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Alzheimer's Disease & Cognitive Health**</li><li class=\"focus-node\">Goal: Support brain plasticity, reduce oxidative stress, and manage vascular risk factors.</li><li><span class=\"focus-category\">✅ Diet Priority (MIND/Mediterranean Diet)</span><ul><li>**Leafy Greens:** 6+ servings/week (Spinach, kale).</li><li>**Berries:** 2+ servings/week (Blueberries, strawberries - neuroprotective).</li><li>**Olive Oil:** Use as the primary cooking oil.</li></ul></li><li><span class=\"focus-category\">🧠 Lifestyle & Cognitive Reserve</span><ul><li>**Cognitive Stimulation:** Learn a language, puzzle, or musical instrument.</li><li>**Quality Sleep:** Crucial for clearing amyloid plaques (7-9 hours).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Omega-3 DHA:** High dose for brain health.</li><li>**B Vitamins:** Folate, B6, B12 (for homocysteine control).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Red Meat & Fried Foods:** Limit to < 4 servings/week.</li><li>**Sedentary Behavior:** Inactivity strongly linked to cognitive decline.</li></ul></li></ul>"
  },
  {
    "id": "obesity",
    "name": "Obesity",
    "contentKey": "obesity",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Obesity (Weight Management)**</li><li class=\"focus-node\">Goal: Achieve and maintain a healthy body composition for chronic disease prevention.</li><li><span class=\"focus-category\">✅ Diet Priority (Calorie/Nutrient Density)</span><ul><li>**High Protein:** Lean meats, eggs, Greek yogurt (increases satiety, protects muscle).</li><li>**High Fiber:** Massive amounts of non-starchy vegetables and legumes.</li><li>**Water:** Drink before meals to aid fullness.</li></ul></li><li><span class=\"focus-category\">🏃 Exercise & Metabolism</span><ul><li>**Strength Training:** 2-3 times/week to build muscle and increase resting metabolism.</li><li>**NEAT:** Increase Non-Exercise Activity Thermogenesis (standing desk).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Vitamin D:** Often deficient in people with obesity.</li><li>**Fiber Supplements:** Glucomannan or psyllium husk (for satiety).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Liquid Calories:** Juices, sodas, caloric coffee drinks (no satiety, high sugar).</li><li>**Ultra-Processed Foods:** Chips, fast food.</li></ul></li></ul>"
  },
  {
    "id": "stroke",
    "name": "Stroke Prevention",
    "contentKey": "stroke",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Stroke Prevention**</li><li class=\"focus-node\">Goal: Control primary risk factors (BP, A-fib, cholesterol) and maintain vascular health.</li><li><span class=\"focus-category\">✅ Diet Priority (Mediterranean/DASH)</span><ul><li>**Potassium & Magnesium:** Essential for blood pressure control.</li><li>**Omega-3s:** Fatty fish reduce inflammation and improve vessel flexibility.</li></ul></li><li><span class=\"focus-category\">🏃 Lifestyle & Screening</span><ul><li>**Regular BP Monitoring:** Crucial action—know your numbers!</li><li>**Cardio Exercise:** 150 minutes of moderate activity per week.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Fish Oil (EPA/DHA):** For inflammation and triglyceride reduction.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Smoking:** The single most powerful factor to eliminate.</li><li>**Excessive Alcohol:** Increases risk of high BP and atrial fibrillation.</li></ul></li></ul>"
  },
  {
    "id": "ischemic-heart",
    "name": "Ischemic heart disease",
    "contentKey": "ischemic-heart",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Ischemic Heart Disease (Coronary Artery Disease)**</li><li class=\"focus-node\">Goal: Reduce plaque buildup in coronary arteries.</li><li><span class=\"focus-category\">✅ Diet Priority (Portfolio Diet/Plant Sterols)</span><ul><li>**Soluble Fiber:** Oats, barley, psyllium (binds to cholesterol in the gut).</li><li>**Plant Sterols/Stanols:** Help block cholesterol absorption.</li><li>**Antioxidants:** Berries, dark chocolate for endothelial health.</li></ul></li><li><span class=\"focus-category\">🏃 Lifestyle & Activity</span><ul><li>**Aerobic Exercise:** Essential for developing collateral circulation and improving heart function.</li><li>**Stress Management:** Chronic stress elevates cortisol.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Omega-3s (EPA/DHA):** Reduces inflammation and risk of fatal arrhythmias.</li><li>**Coenzyme Q10 (CoQ10):** Especially important if taking statin medications.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Trans Fats & Partially Hydrogenated Oils:** Highly pro-inflammatory and artery-damaging.</li><li>**Smoking:** Accelerates plaque formation.</li></ul></li></ul>"
  },
  {
    "id": "copd",
    "name": "Chronic Obstructive Pulmonary Disease (COPD)",
    "contentKey": "copd",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Chronic Obstructive Pulmonary Disease (COPD)**</li><li class=\"focus-node\">Goal: Slow disease progression, manage symptoms, and prevent exacerbations.</li><li><span class=\"focus-category\">🚫 The Overwhelming Priority</span><ul><li class=\"limit-avoid\">**ABSOLUTELY AVOID SMOKING:** Cessation is mandatory to stop progression.</li><li class=\"limit-avoid\">**Avoid Indoor Air Pollution:** Strong fumes, dust, and smoke.</li></ul></li><li><span class=\"focus-category\">✅ Diet Priority (Energy & Hydration)</span><ul><li>**Small, Frequent Meals:** Prevents a full stomach from pressing on the lungs.</li><li>**Protein:** High intake to maintain respiratory muscle mass.</li></ul></li><li><span class=\"focus-category\">🏃 Exercise & Pulmonary Rehab</span><ul><li>**Pulmonary Rehabilitation:** Medically supervised exercise and education are vital.</li></ul></li><li class=\"focus-category\">🔬 Preventative Care</li><ul><li>**Vaccinations:** Annual flu shot and pneumococcal vaccine are critical.</li></ul></li></ul>"
  },
  {
    "id": "ckd",
    "name": "Chronic kidney disease (CKD)",
    "contentKey": "ckd",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Chronic Kidney Disease (CKD)**</li><li class=\"focus-node\">Goal: Slow the decline of kidney function (GFR).</li><li><span class=\"focus-category\">✅ Lifestyle & Hydration</span><ul><li>**Blood Pressure Control:** Strict management is the #1 intervention.</li><li>**Blood Sugar Control:** For diabetics, tight control is essential.</li></ul></li><li><span class=\"focus-category\">✅ Diet Priority (Varies by CKD stage!)</span><ul><li>**Limit Protein:** Lower protein intake may be required in later stages (consult dietitian).</li><li>**Focus on Fresh Foods:** Avoid processed foods high in Sodium, Phosphorus, and Potassium.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**NSAIDs (Ibuprofen/Naproxen):** Avoid routine use, as they can acutely damage kidneys.</li><li>**High-Dose OTC Supplements:** Especially vitamins/herbs not approved by your nephrologist.</li></ul></li></ul>"
  },
  {
    "id": "arthritis",
    "name": "Arthritis (Osteoarthritis and Rheumatoid Arthritis)",
    "contentKey": "arthritis",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Arthritis (OA & RA)**</li><li class=\"focus-node\">Goal: Reduce inflammation (RA) and preserve joint function/cartilage (OA).</li><li><span class=\"focus-category\">✅ Diet Priority (Anti-Inflammatory)</span><ul><li>**Omega-3s:** Fatty fish, walnuts, flax (powerful anti-inflammatory effect for RA).</li><li>**Antioxidants:** Brightly colored fruits and vegetables.</li><li>**Turmeric/Curcumin:** Strong natural anti-inflammatory agent.</li></ul></li><li><span class=\"focus-category\">🏃 Exercise & Joint Support</span><ul><li>**Low-Impact Exercise:** Swimming, cycling, walking (maintains mobility without joint stress).</li><li>**Weight Loss:** Crucial for reducing load on weight-bearing joints (OA).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Glucosamine/Chondroitin:** May offer modest pain relief for some with OA.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Sugar & Refined Carbs:** Fuels chronic, systemic inflammation (bad for RA).</li><li>**High Omega-6 Fats:** Soybean, corn, and sunflower oils (pro-inflammatory).</li></ul></li></ul>"
  },
  {
    "id": "osteoporosis",
    "name": "Osteoporosis",
    "contentKey": "osteoporosis",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Osteoporosis**</li><li class=\"focus-node\">Goal: Maximize bone mineral density and prevent fractures.</li><li><span class=\"focus-category\">✅ Diet Priority (Bone Building)</span><ul><li>**Calcium:** Dairy, fortified milks, dark leafy greens (1000-1200 mg/day).</li><li>**Vitamin K:** Fermented foods, broccoli, kale (K2 is key for directing calcium).</li></ul></li><li><span class=\"focus-category\">🏃 Exercise & Fall Prevention</span><ul><li>**Weight-Bearing Exercise:** Walking, running, hiking (stimulates bone density).</li><li>**Resistance Training:** Lifting weights/bodyweight.</li><li>**Balance Training:** Tai Chi, yoga (essential for preventing falls).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Vitamin D3:** Essential for calcium absorption (800-2000 IU/day).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Excessive Alcohol & Caffeine:** May interfere with calcium absorption.</li></ul></li></ul>"
  },
  {
    "id": "heart-failure",
    "name": "Heart failure",
    "contentKey": "heart-failure",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Heart Failure (HF)**</li><li class=\"focus-node\">Goal: Manage fluid volume, reduce cardiac load, and improve quality of life.</li><li><span class=\"focus-category\">✅ Lifestyle & Monitoring</span><ul><li>**Daily Weight Check:** Report sudden gains (>2 lbs overnight or 5 lbs/week) immediately.</li><li>**Fluid Restriction:** Strictly adhere to physician-prescribed limits.</li></ul></li><li><span class=\"focus-category\">✅ Diet Priority (Low Sodium)</span><ul><li>**Strict Sodium Limit:** Aim for < 1500–2000 mg/day (use fresh foods).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Coenzyme Q10 (CoQ10):** May improve heart muscle energy.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Excessive Fluid Intake:** Leads to fluid overload and congestion.</li><li>**NSAIDs:** Can cause fluid retention and weaken the heart.</li></ul></li></ul>"
  },
  {
    "id": "parkinsons",
    "name": "Parkinson's disease",
    "contentKey": "parkinsons",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Parkinson's Disease (PD)**</li><li class=\"focus-node\">Goal: Manage motor symptoms, maintain function, and address non-motor symptoms.</li><li><span class=\"focus-category\">✅ Diet Priority (Absorption & Function)</span><ul><li>**Hydration & Fiber:** Essential for combating common constipation.</li><li>**Timing Protein:** Time protein intake away from Levodopa medication (consult specialist).</li></ul></li><li><span class=\"focus-category\">🏃 Exercise & Movement</span><ul><li>**HIGH-Intensity Exercise:** Shown to be neuroprotective.</li><li>**Specific Exercises:** Dance, Tai Chi, and yoga improve balance and gait.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Vitamin D:** Deficiency is common in PD.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Sedentary Lifestyle:** Leads to faster functional decline.</li><li>**Fall Hazards:** Remove rugs, ensure good lighting at home.</li></ul></li></ul>"
  },
  {
    "id": "influenza",
    "name": "Influenza and pneumonia",
    "contentKey": "influenza",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Influenza and Pneumonia Prevention**</li><li class=\"focus-node\">Goal: Maximize immune defense and prevent respiratory infection.</li><li><span class=\"focus-category\">🔬 The Overwhelming Priority</span><ul><li>**Annual Flu Shot:** Get the high-dose vaccine if age 65 or older.</li><li>**Pneumococcal Vaccines:** Stay up-to-date with PCV13 and PPSV23 recommendations.</li></ul></li><li><span class=\"focus-category\">✅ Immune Support Diet</span><ul><li>**Zinc:** Oysters, beef, seeds, legumes (crucial for immune cell function).</li><li>**Probiotics:** Kefir, yogurt (supports gut-immune axis).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Vitamin D:** Maintain optimal levels (linked to lower respiratory infection risk).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Poor Sleep:** Chronic sleep deprivation severely weakens immune response.</li></ul></li></ul>"
  },
  {
    "id": "gout",
    "name": "Gout",
    "contentKey": "gout",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Gout**</li><li class=\"focus-node\">Goal: Lower uric acid levels and prevent painful flares.</li><li><span class=\"focus-category\">✅ Diet Priority (Uric Acid Control)</span><ul><li>**Cherries/Cherry Juice:** Strong evidence for reducing flare frequency.</li><li>**Low-Fat Dairy:** Linked to lower serum uric acid levels.</li><li>**Hydration:** Maintain high water intake to help flush uric acid.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)</span><ul><li>**Vitamin C:** 500 mg/day may help lower uric acid levels.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Alcohol:** Especially beer and liquor (significantly increases risk).</li><li>**High-Purine Foods:** Red meat, organ meats, and certain seafood.</li><li>**High Fructose Corn Syrup (HFCS):** Increases uric acid production.</li></ul></li></ul>"
  },
  {
    "id": "macular",
    "name": "Macular degeneration",
    "contentKey": "macular",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Macular Degeneration (AMD)**</li><li class=\"focus-node\">Goal: Protect the retina and slow disease progression.</li><li><span class=\"focus-category\">✅ Diet Priority (Eye Protection)</span><ul><li>**Lutein & Zeaxanthin:** Daily intake from dark leafy greens (spinach, kale) and colored vegetables.</li><li>**Omega-3s:** Fatty fish for retinal cell health.</li></ul></li><li><span class=\"focus-category\">🔬 Screening & Protection</span><ul><li>**Annual Eye Exam:** Monitor vision changes and fundus for drusen.</li><li>**UV Protection:** Wear sunglasses that block 99-100% of UVA/UVB rays.</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Ophthalmologist)</span><ul><li>**AREDS 2 Formula:** High-dose Vitamin C, E, Zinc, Copper, Lutein, and Zeaxanthin (for intermediate/advanced AMD only).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Smoking:** Doubles the risk of AMD progression (ABSOLUTELY AVOID).</li></ul></li></ul>"
  },
  {
    "id": "cataracts",
    "name": "Cataracts",
    "contentKey": "cataracts",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Cataracts**</li><li class=\"focus-node\">Goal: Slow the clouding of the eye lens.</li><li><span class=\"focus-category\">✅ Diet Priority (Antioxidants)</span><ul><li>**Vitamin C:** High intake from citrus, peppers, and broccoli (protects lens from oxidation).</li><li>**Vitamin E:** Nuts, seeds (potent antioxidant).</li></ul></li><li><span class=\"focus-category\">🔬 Protection</span><ul><li>**UV Protection:** Wear sunglasses outdoors.</li><li>**Blood Sugar Control:** Strict management if diabetic.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Smoking:** Increases cataract risk significantly.</li><li>**Excessive Sun Exposure:** Without proper eye protection.</li></ul></li></ul>"
  },
  {
    "id": "glaucoma",
    "name": "Glaucoma",
    "contentKey": "glaucoma",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Glaucoma**</li><li class=\"focus-node\">Goal: Maintain low intraocular pressure (IOP) to preserve vision.</li><li><span class=\"focus-category\">✅ Lifestyle & Diet</span><ul><li>**Moderate Caffeine:** High caffeine intake may transiently raise IOP.</li><li>**Nitrate-Rich Greens:** May promote ocular blood flow.</li></ul></li><li><span class=\"focus-category\">🏃 Exercise & Monitoring</span><ul><li>**Moderate Aerobics:** Regular, moderate cardio lowers IOP over time.</li><li>**Avoid Straining:** Limit heavy lifting or head-down positions.</li><li>**Regular IOP Checks:** Adhere strictly to the ophthalmologist's schedule.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Rapid Large Fluid Intake:** Drinking large volumes of water quickly can temporarily spike IOP.</li><li>**Medication Non-Compliance:** Missing or delaying eye drops is the primary cause of progression.</li></ul></li></ul>"
  },
  {
    "id": "shingles",
    "name": "Shingles (Herpes Zoster)",
    "contentKey": "shingles",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Shingles (Herpes Zoster) Prevention**</li><li class=\"focus-node\">Goal: Boost immunity to prevent reactivation of the VZV virus.</li><li><span class=\"focus-category\">🔬 The Overwhelming Priority</span><ul><li>**Vaccination:** Get the Shingrix vaccine (recommended for adults 50+).</li></ul></li><li><span class=\"focus-category\">✅ Diet & Immune Support</span><ul><li>**General Immune Health:** High zinc, Vitamin C, and Vitamin D.</li></ul></li><li><span class=\"focus-category\">🧘 Lifestyle</span><ul><li>**Stress Management:** Chronic stress is a known trigger for VZV reactivation.</li><li>**Adequate Sleep:** Essential for maintaining robust immune function.</li></ul></li></ul>"
  },
  {
    "id": "pressure-sores",
    "name": "Pressure sores (bedsores)",
    "contentKey": "pressure-sores",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Pressure Sores (Bedsores) & Skin Breakdown**</li><li class=\"focus-node\">Goal: Maintain skin integrity and promote tissue repair.</li><li><span class=\"focus-category\">🏃 Movement & Positioning</span><ul><li>**Repositioning:** Change position every 2 hours (or more frequently in a chair).</li><li>**Offload Heels:** Use pillows or specialized boots to keep heels suspended.</li></ul></li><li><span class=\"focus-category\">✅ Diet Priority (Repair & Integrity)</span><ul><li>**High Protein:** Crucial for tissue repair (lean meat, eggs, dairy, protein supplements).</li><li>**Vitamin C & Zinc:** Necessary co-factors for collagen and wound healing.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Moisture/Shear:** Avoid friction; manage incontinence promptly.</li><li>**Malnutrition:** Undernutrition severely impairs skin healing.</li></ul></li></ul>"
  },
  {
    "id": "incontinence",
    "name": "Urinary incontinence",
    "contentKey": "incontinence",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Urinary Incontinence**</li><li class=\"focus-node\">Goal: Strengthen pelvic floor muscles and manage fluid intake.</li><li><span class=\"focus-category\">🏃 Lifestyle & Exercises</span><ul><li>**Pelvic Floor (Kegel) Exercises:** Perform 3 sets of 10 contractions daily.</li><li>**Bladder Training:** Gradually increasing the time between voids.</li></ul></li><li><span class=\"focus-category\">✅ Fluid Management**<ul><li>**Timed Intake:** Drink most fluids before 6 PM.</li><li>**Adequate Hydration:** Avoid dehydration.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Bladder Irritants:** Caffeine, alcohol, carbonated drinks, and acidic foods.</li><li>**Smoking:** Causes chronic coughing which stresses the pelvic floor.</li></ul></li></ul>"
  },
  {
    "id": "bph",
    "name": "Benign prostatic hyperplasia (in men)",
    "contentKey": "bph",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Benign Prostatic Hyperplasia (BPH) / Enlarged Prostate**</li><li class=\"focus-node\">Goal: Reduce urinary symptoms and prevent acute retention.</li><li><span class=\"focus-category\">✅ Diet & Management</span><ul><li>**Zinc:** Found in pumpkin seeds, nuts, and shellfish (important for prostate health).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Urologist)</span><ul><li>**Saw Palmetto:** May offer mild relief for some symptoms.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Caffeine & Alcohol:** Act as diuretics and bladder irritants.</li><li>**Fluids Before Bed:** Stop drinking fluids 2-3 hours before sleep.</li></ul></li></ul>"
  },
  {
    "id": "depression",
    "name": "Depression",
    "contentKey": "depression",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Depression**</li><li class=\"focus-node\">Goal: Enhance mood, energy, and engagement; seek professional help.</li><li><span class=\"focus-category\">🏃 Lifestyle & Social Connection</span><ul><li>**Exercise:** 30 minutes of brisk walking daily.</li><li>**Socialization:** Combat isolation; maintain regular contact with others.</li></ul></li><li><span class=\"focus-category\">✅ Diet & Nutrition**<ul><li>**Omega-3s (EPA):** Linked to improved mood regulation.</li><li>**B Vitamins (Folate, B12):** Essential for neurotransmitter synthesis.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Alcohol:** A CNS depressant that worsens mood and sleep quality.</li></ul></li></ul>"
  },
  {
    "id": "anxiety",
    "name": "Anxiety",
    "contentKey": "anxiety",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Anxiety**</li><li class=\"focus-node\">Goal: Reduce physiological arousal and manage persistent worry.</li><li><span class=\"focus-category\">🧘 Relaxation Techniques**<ul><li>**Mindfulness/Meditation:** Practice daily deep breathing or body scan exercises.</li></ul></li><li><span class=\"focus-category\">🏃 Lifestyle**<ul><li>**Routine:** Establish a consistent daily schedule, especially sleep and wake times.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Caffeine:** A stimulant that can mimic and trigger anxiety symptoms.</li><li>**Excessive News/Social Media:** Limit exposure to stressful inputs.</li></ul></li></ul>"
  },
  {
    "id": "hearing-loss",
    "name": "Hearing loss (presbycusis)",
    "contentKey": "hearing-loss",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Hearing Loss (Presbycusis) & Prevention**</li><li class=\"focus-node\">Goal: Preserve residual hearing and maintain cognitive connection.</li><li><span class=\"focus-category\">🔬 Protection & Screening**<ul><li>**Hearing Protection:** Use earplugs in loud environments.</li><li>**Annual Screening:** Get a baseline hearing test.</li><li>**Hearing Aids:** Use devices as prescribed.</li></ul></li><li><span class=\"focus-category\">✅ Diet Support**<ul><li>**B Vitamins & Folate:** Essential for nerve health and blood flow.</li><li>**Omega-3s:** Linked to slower age-related hearing decline.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Untreated Hypertension/Diabetes:** Vascular damage accelerates hearing loss.</li><li>**Loud Noise Exposure:** Continuous exposure causes irreversible damage.</li></ul></li></ul>"
  },
  {
    "id": "thyroid",
    "name": "Thyroid gland disorders",
    "contentKey": "thyroid",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Thyroid Gland Disorders (Hypo/Hyperthyroidism)**</li><li class=\"focus-node\">Goal: Maintain optimal TSH, T3, and T4 levels through treatment adherence.</li><li><span class=\"focus-category\">🔬 Treatment Adherence**<ul><li>**Medication Consistency:** Take thyroid hormone replacement at the same time every day.</li><li>**Wait to Eat:** Wait 30-60 minutes after taking medication before eating.</li></ul></li><li><span class=\"focus-category\">✅ Diet & Minerals**<ul><li>**Iodine:** Essential for hormone production (*do not over-supplement*).</li><li>**Selenium & Zinc:** Needed for T4 to T3 conversion.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Soy/High Fiber/Calcium Supplements:** Do not take within 4 hours of Levothyroxine.</li></ul></li></ul>"
  },
  {
    "id": "anemia",
    "name": "Anemia",
    "contentKey": "anemia",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Anemia (Nutritional Deficiencies)**</li><li class=\"focus-node\">Goal: Restore healthy hemoglobin/red blood cell levels.</li><li><span class=\"focus-category\">✅ Diet Priority (Absorption Focus)**<ul><li>**Iron (Heme):** Red meat, liver, dark poultry (most absorbable form).</li><li>**Folate (B9):** Leafy greens, fortified cereals, beans.</li><li>**Vitamin B12:** Meat, fish, dairy (Requires testing for deficiency).</li><li>**Vitamin C:** Eat with iron sources to enhance absorption.</li></ul></li><li><span class=\"focus-category\">🔬 Diagnostics**<ul><li>**Testing:** Find the root cause (Iron, B12, or Folate deficiency? Bleeding?).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Tannins/Caffeine:** Do not consume tea or coffee within 1 hour of taking iron supplements.</li></ul></li></ul>"
  },
  {
    "id": "liver",
    "name": "Chronic liver disease",
    "contentKey": "liver",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Chronic Liver Disease (Fatty Liver/Cirrhosis Prevention)**</li><li class=\"focus-node\">Goal: Reduce liver fat and inflammation.</li><li><span class=\"focus-category\">🏃 Lifestyle & Weight**<ul><li>**Weight Loss:** Losing even 5-10% of body weight can significantly reverse Fatty Liver Disease (NAFLD).</li><li>**Exercise:** Regular aerobic activity helps burn liver fat.</li></ul></li><li><span class=\"focus-category\">✅ Diet Priority**<ul><li>**Mediterranean Diet:** High in healthy fats, fiber, and whole foods.</li><li>**Coffee:** Regular, moderate intake (1-3 cups/day) is linked to lower liver disease risk.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Alcohol:** The primary toxin; cessation is critical.</li><li>**Fructose & Sugar:** Soft drinks, juices, baked goods (fructose promotes liver fat).</li></ul></li></ul>"
  },
  {
    "id": "social-isolation",
    "name": "Social isolation and loneliness",
    "contentKey": "social-isolation",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Social Isolation and Loneliness**</li><li class=\"focus-node\">Goal: Increase meaningful social interaction and cognitive engagement.</li><li><span class=\"focus-category\">🤝 Action Plan**<ul><li>**Volunteer:** Join local groups or causes aligned with your interests.</li><li>**Formal Groups:** Enroll in a class, book club, or community group.</li></ul></li><li><span class=\"focus-category\">🏃 Physical Activity**<ul><li>**Group Exercise:** Join walking clubs or group fitness.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Withdrawal:** Actively resist the urge to decline invitations or withdraw from social contact.</li></ul></li></ul>"
  },
  {
    "id": "falls",
    "name": "Falls and fall-related injuries",
    "contentKey": "falls",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Falls and Fall-Related Injuries**</li><li class=\"focus-node\">Goal: Improve balance, strength, and identify home hazards.</li><li><span class=\"focus-category\">🏃 Exercise & Balance**<ul><li>**Balance Training:** Tai Chi, yoga, or standing on one foot daily (evidence-based).</li><li>**Strength Training:** Focus on legs and core.</li></ul></li><li><span class=\"focus-category\">🏠 Home Hazard Reduction**<ul><li>**Remove Rugs:** Eliminate tripping hazards.</li><li>**Lighting:** Use bright, motion-sensor lighting.</li><li>**Handrails:** Install grab bars in bathrooms and on all stairs.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Sedatives/Sleep Aids:** Can cause dizziness and grogginess.</li><li>**Rushing:** Take your time when getting up from a chair or bed.</li></ul></li></ul>"
  },
  {
    "id": "malnutrition",
    "name": "Malnutrition",
    "contentKey": "malnutrition",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Malnutrition**</li><li class=\"focus-node\">Goal: Increase caloric and nutrient density to prevent sarcopenia and promote immunity.</li><li><span class=\"focus-category\">✅ Diet Priority (Density)**<ul><li>**High Protein:** Include a source of lean protein at every meal (1.0–1.2 g/kg body weight).</li><li>**High Calorie Density:** Add healthy fats (olive oil, nuts, avocado) to meals.</li><li>**Meal Timing:** Small, frequent meals are often better tolerated.</li></ul></li><li><span class=\"focus-category\">🔬 Identification**<ul><li>**Monitor Weight:** Report unintentional weight loss of 5% in one month.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Unsupervised Restrictive Diets:** Avoid eliminating entire food groups unless medically necessary.</li></ul></li></ul>"
  },
  {
    "id": "sleep-disorders",
    "name": "Sleep disorders (e.g., insomnia, sleep apnea)",
    "contentKey": "sleep-disorders",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Sleep Disorders (Insomnia, Sleep Apnea)**</li><li class=\"focus-node\">Goal: Optimize sleep hygiene and address underlying disorders.</li><li><span class=\"focus-category\">😴 Sleep Hygiene Protocol**<ul><li>**Consistency:** Maintain the same bedtime and wake-up time 7 days a week.</li><li>**Environment:** Keep the room dark, quiet, and cool.</li><li>**No Screens:** Avoid blue light for 1 hour before bed.</li></ul></li><li><span class=\"focus-category\">🔬 Screening**<ul><li>**Apnea Check:** Get tested if you snore loudly or feel tired despite a full night's sleep.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Caffeine/Alcohol:** Avoid these within 6 hours of bedtime.</li><li>**Naps:** Limit daytime naps to 20-30 minutes if struggling with nighttime sleep.</li></ul></li></ul>"
  },
  {
    "id": "alcohol-use",
    "name": "Excessive alcohol use",
    "contentKey": "alcohol-use",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Excessive Alcohol Use**</li><li class=\"focus-node\">Goal: Reduce intake to recommended limits (or stop) to minimize long-term health damage.</li><li><span class=\"focus-category\">🩺 Guidelines & Support**<ul><li>**Recommended Limit:** Up to 1 drink/day for women; up to 2 drinks/day for men.</li><li>**Zero Tolerance:** Cessation is required for many liver/heart conditions.</li><li>**Seek Help:** Contact primary care physician or support groups (e.g., AA).</li></ul></li><li><span class=\"focus-category\">✅ Countermeasures**<ul><li>**Water:** Substitute alcoholic drinks with sparkling water or low-calorie mocktails.</li></ul></li><li class=\"limit-avoid\">🚫 **Avoid**<ul><li>**Binge Drinking:** Never consume more than 4 drinks in a single day.</li><li>**Mixing with Medication:** Highly dangerous.</li></ul></li></ul>"
  },
  {
    "id": "tobacco-use",
    "name": "Tobacco use",
    "contentKey": "tobacco-use",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Tobacco Use (Cessation)**</li><li class=\"focus-node\">Goal: Achieve permanent abstinence to rapidly reduce cardiovascular and cancer risks.</li><li><span class=\"focus-category\">🩺 Action & Support**<ul><li>**Consult MD:** Discuss FDA-approved cessation aids (patches, gum, lozenges, prescription medication).</li><li>**Set a Quit Date:** Prepare the environment by removing all tobacco products.</li></ul></li><li><span class=\"focus-category\">✅ Countermeasures**<ul><li>**Oral Fixation:** Use gum, hard candies, or crunchy snacks.</li><li>**Exercise:** A brisk walk can effectively reduce cravings.</li></ul></li><li class=\"limit-avoid\">🚫 **Avoid**<ul><li>**\"Just one puff\" fallacy:** Abstinence must be absolute.</li><li>**Triggers:** Identify and avoid places or people strongly associated with smoking.</li></ul></li></ul>"
  },
  {
    "id": "sedentary",
    "name": "Sedentary lifestyle",
    "contentKey": "sedentary",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Sedentary Lifestyle**</li><li class=\"focus-node\">Goal: Break up long periods of sitting and meet physical activity guidelines.</li><li><span class=\"focus-category\">🏃 Action Plan**<ul><li>**Break Up Sitting:** Get up and move for 5 minutes every hour.</li><li>**NEAT:** Increase Non-Exercise Activity Thermogenesis (take stairs, stand when on the phone).</li><li>**Step Goal:** Aim for 7,000–10,000 steps per day.</li></ul></li><li><span class=\"focus-category\">✅ Long-Term Strategy**<ul><li>**Schedule Activity:** Treat exercise appointments as non-negotiable meetings.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Prolonged Screen Time:** Use standing desks or active workstations.</li></ul></li></ul>"
  },
  {
    "id": "oral-health",
    "name": "Poor oral health",
    "contentKey": "oral-health",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Poor Oral Health (Periodontal Disease)**</li><li class=\"focus-node\">Goal: Prevent gum inflammation/bone loss and reduce systemic inflammation.</li><li><span class=\"focus-category\">🔬 Hygiene Protocol**<ul><li>**Brush:** Twice daily for 2 minutes using fluoride toothpaste.</li><li>**Floss:** Daily flossing or interdental cleaning.</li><li>**Dental Visits:** See a dentist and hygienist twice annually.</li></ul></li><li><span class=\"focus-category\">✅ Diet & Systemic Link**<ul><li>**Vitamin C:** For collagen and gum tissue health.</li><li>**Calcium/Vitamin D:** For jawbone integrity.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Smoking:** Major risk factor for severe periodontal disease.</li><li>**Frequent Sugar/Acidic Snacks:** Promotes decay and erosion.</li></ul></li></ul>"
  },
  {
    "id": "dehydration",
    "name": "Dehydration",
    "contentKey": "dehydration",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Dehydration**</li><li class=\"focus-node\">Goal: Maintain optimal fluid balance for cognitive and kidney function.</li><li><span class=\"focus-category\">✅ Hydration Protocol**<ul><li>**Consistent Intake:** Drink small amounts of fluid frequently throughout the day.</li><li>**Water-Rich Foods:** Eat fruits and vegetables (cucumber, watermelon).</li></ul></li><li><span class=\"focus-category\">🔬 Monitoring**<ul><li>**Urine Check:** Urine should be pale yellow, not dark amber.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Excessive Diuretics:** Monitor diuretics (medications, coffee) carefully.</li><li>**Waiting for Thirst:** Thirst signal declines with age; drink on a schedule.</li></ul></li></ul>"
  },
  {
    "id": "polypharmacy",
    "name": "Polypharmacy (side effects from multiple medications)",
    "contentKey": "polypharmacy",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Polypharmacy (Managing Multiple Medications)**</li><li class=\"focus-node\">Goal: Minimize side effects, interactions, and inappropriate use.</li><li><span class=\"focus-category\">🩺 Action Plan**<ul><li>**Annual Review (Medication Reconciliation):** Schedule a specific appointment to review every single drug and supplement you take.</li><li>**\"Brown Bag\" Review:** Bring all bottles to every doctor visit.</li><li>**Maintain a List:** Keep an up-to-date, legible list of all medications, doses, and times.</li></ul></li><li><span class=\"focus-category\">💊 Safety**<ul><li>**Pillbox/Organizer:** Use a daily/weekly organizer.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Shared Medications:** Never take a medication prescribed for someone else.</li><li>**Stopping Medications:** Never stop a prescribed medication without first consulting the prescribing physician.</li></ul></li></ul>"
  },
  {
    "id": "fatigue",
    "name": "Fatigue and general weakness",
    "contentKey": "fatigue",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Fatigue and General Weakness**</li><li class=\"focus-node\">Goal: Identify underlying causes (anemia, thyroid, sleep) and optimize energy production.</li><li><span class=\"focus-category\">🔬 Diagnostics**<ul><li>**Blood Work:** Check for common causes (Anemia, Thyroid dysfunction, Vitamin D deficiency).</li><li>**Sleep Study:** If poor sleep is suspected.</li></ul></li><li><span class=\"focus-category\">✅ Lifestyle & Energy**<ul><li>**Pacing:** Distribute energy-heavy tasks throughout the day; prioritize rest.</li><li>**High-Quality Protein & Iron:** For energy substrates.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Skipping Meals:** Leads to energy crashes.</li><li>**Overexertion:** Don't push through deep exhaustion.</li></ul></li></ul>"
  },
  {
    "id": "constipation",
    "name": "Constipation and other bowel problems",
    "contentKey": "constipation",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Constipation and other Bowel Problems**</li><li class=\"focus-node\">Goal: Promote regular, soft bowel movements.</li><li><span class=\"focus-category\">✅ Diet Priority (Fiber & Fluid)**<ul><li>**Fiber:** Aim for 25–35g/day from fruits (prunes, berries), vegetables, and whole grains.</li><li>**Water:** High fluid intake is essential.</li><li>**Probiotics:** Kefir, yogurt, or fermented foods.</li></ul></li><li><span class=\"focus-category\">🏃 Movement**<ul><li>**Activity:** Daily walking or light exercise stimulates gut movement.</li><li>**Positioning:** Use a footstool to facilitate bowel movements.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Inactivity:** Long periods of sitting worsen the issue.</li><li>**Overuse of Stimulant Laxatives:** Can lead to dependency.</li></ul></li></ul>"
  },
  {
    "id": "sarcopenia",
    "name": "Decline in muscle mass (sarcopenia)",
    "contentKey": "sarcopenia",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Decline in Muscle Mass (Sarcopenia)**</li><li class=\"focus-node\">Goal: Preserve and build muscle size and strength.</li><li><span class=\"focus-category\">🏃 The Overwhelming Priority**<ul><li>**Resistance Training:** Lift weights or use resistance bands 2-3 times per week (mandatory).</li><li>**Intensity:** Must work the muscles to fatigue (RPE 7-8/10).</li></ul></li><li><span class=\"focus-category\">✅ Diet Priority (Muscle Building)**<ul><li>**High Protein:** 1.2–1.6 g/kg body weight/day (target 20-40g post-exercise).</li><li>**Leucine:** Amino acid found in dairy/whey (critical for initiating muscle synthesis).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Sedentary Lifestyle:** Immobilization leads to rapid, severe muscle loss.</li><li>**Low-Protein Diet:** Insufficient protein makes muscle gain impossible.</li></ul></li></ul>"
  },
  {
    "id": "osteopenia",
    "name": "Decline in bone density (osteopenia)",
    "contentKey": "osteopenia",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Decline in Bone Density (Osteopenia/Osteoporosis)**</li><li class=\"focus-node\">Goal: Maximize bone mineral density and prevent fractures.</li><li><span class=\"focus-category\">🏃 Exercise & Fall Prevention**<ul><li>**Weight-Bearing Exercise:** Walking, running, hiking (stimulates bone density).</li><li>**Resistance Training:** Lifting weights/bodyweight.</li><li>**Balance Training:** Tai Chi, yoga (essential for preventing falls).</li></ul></li><li><span class=\"focus-category\">✅ Diet Priority (Bone Building)**<ul><li>**Calcium:** Dairy, fortified milks, dark leafy greens (1000-1200 mg/day).</li><li>**Vitamin K:** Fermented foods, broccoli, kale (K2 is key for directing calcium).</li></ul></li><li><span class=\"focus-category\">💊 Supplements (Consult Physician)**<ul><li>**Vitamin D3:** Essential for calcium absorption (800-2000 IU/day).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Excessive Alcohol:** Damages bone-forming cells.</li><li>**Smoking:** Reduces bone density and impairs healing.</li></ul></li></ul>"
  },
  {
    "id": "delirium",
    "name": "Delirium",
    "contentKey": "delirium",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Delirium (Acute Confusion)**</li><li class=\"focus-node\">Goal: Prevent acute cognitive changes by optimizing hydration, sleep, and environment.</li><li><span class=\"focus-category\">🧠 Prevention Protocol**<ul><li>**Hydration:** Ensure consistent fluid intake throughout the day.</li><li>**Sleep Hygiene:** Maintain a consistent sleep-wake cycle; minimize nighttime disturbances.</li><li>**Orientation:** Use clocks, calendars, and frequent reality orientation (e.g., \"You are in the hospital\").</li></ul></li><li><span class=\"focus-category\">🔬 Identification**<ul><li>**Recognize Change:** Delirium is an acute *change* in attention/awareness, not a chronic state. Report immediately.</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Inappropriate Medications:** Minimize sedatives, anticholinergics, and narcotics when possible.</li><li>**Sensory Deprivation:** Ensure hearing aids and glasses are worn to prevent confusion.</li></ul></li></ul>"
  },
  {
    "id": "immune-function",
    "name": "Reduced immune function (immunosenescence)",
    "contentKey": "immune-function",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Reduced Immune Function (Immunosenescence)**</li><li class=\"focus-node\">Goal: Strengthen the immune system to fight infection and cancer cells.</li><li><span class=\"focus-category\">🔬 The Overwhelming Priority**<ul><li>**Vaccination Schedule:** Stay current on all recommended vaccines (Flu, Pneumonia, Shingles, Tdap, COVID).</li></ul></li><li><span class=\"focus-category\">✅ Diet & Lifestyle**<ul><li>**Micronutrients:** Ensure adequate Zinc, Selenium, Iron, and B Vitamins.</li><li>**Gut Health:** Daily fermented foods or probiotics (the gut is central to immunity).</li><li>**Sleep & Stress:** Optimal sleep and low chronic stress are mandatory for immune cell function.</li></ul></li><li><span class=\"focus-category\">🏃 Movement**<ul><li>**Moderate Exercise:** Regular activity improves immune surveillance (avoid extreme, exhausting exercise).</li></ul></li></ul>"
  },
  {
    "id": "cognitive-decline",
    "name": "Cognitive decline (not including dementia)",
    "contentKey": "cognitive-decline",
    "htmlContent": "<ul class=\"root\"><li class=\"focus-node\">🎯 **FOCUS: Cognitive Decline (Non-Dementia)**</li><li class=\"focus-node\">Goal: Preserve executive function, memory, and processing speed (MCI prevention).</li><li><span class=\"focus-category\">🧠 Cognitive Reserve Building**<ul><li>**Novelty:** Continually learn new skills (e.g., musical instrument, new language, advanced puzzles) to build new neural pathways.</li><li>**Socialize:** Highly correlated with slower cognitive decline.</li></ul></li><li><span class=\"focus-category\">✅ Diet & Vascular Health**<ul><li>**MIND Diet:** Hybrid of Mediterranean and DASH diets (emphasizing berries, nuts, and greens).</li><li>**Blood Flow:** Manage blood pressure, cholesterol, and blood sugar (vascular health = brain health).</li></ul></li><li class=\"limit-avoid\">🚫 **Limit / Avoid**<ul><li>**Chronic Sleep Deprivation:** Impairs memory consolidation and amyloid clearance.</li><li>**Hearing Loss:** Untreated hearing loss accelerates decline; use aids if necessary.</li></ul></li></ul>"
  }
];

