
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. APPLICATION DATA
    // ==========================================

    const STORAGE_KEY = "strokeAssessmentUpdated";

    const sectionNames = [
        "History",
        "General Physical Examination",
        "Higher Mental Function Examination",
        "Cranial Nerve Examination",
        "Motor System Examination",
        "Sensory System Examination",
        "Cerebellar Examination & Gait Assessment",
        "Functional Assessment Scales",
        "Investigations",
        "Summary, Diagnosis & Rehabilitation Plan"
    ];

    const roman = [
        "I", "II", "III", "IV", "V",
        "VI", "VII", "VIII", "IX", "X"
    ];

    let appData = {
        patient: {},
        sections: {}
    };

    let currentSection = 0;


    // ==========================================
    // 2. LOAD AND SAVE
    // ==========================================

    function loadData() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const parsed = JSON.parse(saved);
                appData.patient = parsed.patient || {};
                appData.sections = parsed.sections || {};
            }
        } catch (error) {
            console.error("Error loading data:", error);
        }
    }

    function saveData() {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(appData)
        );
    }


    // ==========================================
    // 3. SCREEN CONTROL
    // ==========================================

    function showScreen(screenId) {
        document.querySelectorAll(".screen").forEach(function (screen) {
            screen.classList.add("hidden");
        });

        document.getElementById(screenId).classList.remove("hidden");
    }


    // ==========================================
    // 4. FORM FIELD HELPERS
    // ==========================================

    function textField(label, name) {
        return `
            <div class="form-field">
                ${label ? `<label>${label}</label>` : ""}
                <input type="text" class="field-line" name="${name}">
            </div>
        `;
    }

    function areaField(label, name) {
        return `
            <div class="form-field">
                <label>${label}</label>
                <textarea name="${name}"></textarea>
            </div>
        `;
    }

    function checkboxField(label, name, options) {
        let html = `
            <div class="form-field">
                ${label ? `<label>${label}</label>` : ""}
                <div class="checkbox-group">
        `;

        options.forEach(function (option, index) {
            const id = name + "_" + index;

            html += `
                <label class="checkbox-option" for="${id}">
                    <input
                        type="checkbox"
                        id="${id}"
                        name="${name}"
                        value="${option}">
                    ${option}
                </label>
            `;
        });

        html += `</div></div>`;
        return html;
    }

    function radioField(label, name, options) {
        let html = `
            <div class="form-field">
                <label>${label}</label>
                <div class="checkbox-group">
        `;

        options.forEach(function (option, index) {
            const id = name + "_" + index;

            html += `
                <label class="checkbox-option" for="${id}">
                    <input
                        type="radio"
                        id="${id}"
                        name="${name}"
                        value="${option.value}">
                    ${option.label}
                </label>
            `;
        });

        html += `</div></div>`;
        return html;
    }

    function subheading(text, italic = false) {
        return `
            <div class="form-subheading ${italic ? "italic" : ""}">
                ${text}
            </div>
        `;
    }

    function selectField(label, name, options) {
        let html = `
            <div class="form-field">
                <label>${label}</label>
                <select name="${name}">
                    <option value="">Select</option>
        `;

        options.forEach(function (option) {
            html += `<option value="${option}">${option}</option>`;
        });

        html += `</select></div>`;
        return html;
    }


    // ==========================================
    // 5. TABLE HELPER
    // ==========================================

    function clinicalTable(title, headings, rows, prefix) {
        let html = "";

        if (title) {
            html += subheading(title);
        }

        html += `
            <div class="reference-table">
            <table>
                <thead><tr>
        `;

        headings.forEach(function (heading) {
            html += `<th>${heading}</th>`;
        });

        html += `</tr></thead><tbody>`;

        rows.forEach(function (row, rowIndex) {
            html += `<tr><td>${row}</td>`;

            for (let column = 1; column < headings.length; column++) {
                const fieldName = prefix + "_" + rowIndex + "_" + column;

                html += `
                    <td>
                        <input
                            type="text"
                            class="table-input"
                            name="${fieldName}">
                    </td>
                `;
            }

            html += `</tr>`;
        });

        html += `</tbody></table></div>`;
        return html;
    }


    // ==========================================
    // 6. SECTION I - HISTORY
    // ==========================================

    function historySection() {
        return `

            <h3>A. History of Presenting Illness (HPI)</h3>

            ${checkboxField("", "onsetType", [
                "Sudden onset",
                "Gradual onset"
            ])}

            ${checkboxField("", "strokeType", [
                "Ischemic stroke",
                "Hemorrhagic stroke",
                "Type not yet established"
            ])}

            ${checkboxField("", "weakness", [
                "Right-sided weakness",
                "Left-sided weakness",
                "Bilateral"
            ])}

            ${checkboxField("", "affectedLimb", [
                "Upper limb",
                "Lower limb"
            ])}

            ${subheading("Associated symptoms at onset:", true)}

            ${checkboxField("", "associatedSymptoms", [
                "Slurring of speech",
                "Deviation of angle of mouth",
                "Swallowing difficulty",
                "Sensory symptoms",
                "Visual disturbance",
                "Headache",
                "Seizures",
                "Loss of consciousness",
                "Vomiting",
                "Difficulty in passing urine/stools"
            ])}

            ${textField("Progression of symptoms:", "symptomProgression")}

            ${textField(
                "Time of onset to hospital arrival (window period):",
                "arrivalWindow"
            )}

            ${checkboxField("", "acuteTreatment", [
                "IV thrombolysis given",
                "Mechanical thrombectomy done",
                "Neither — conservative management"
            ])}

            ${textField("Duration of hospital / ICU stay:", "hospitalStay")}

            ${areaField(
                "Current functional status (mobility, ADLs, speech, swallowing):",
                "currentFunctionalStatus"
            )}

            <h3>B. Past History</h3>

            ${checkboxField("", "pastMedicalHistory", [
                "Hypertension",
                "Diabetes mellitus",
                "Dyslipidemia",
                "Cardiac disease (AF / IHD / valvular)",
                "Previous stroke / TIA",
                "Seizure disorder",
                "Chronic kidney disease",
                "Thyroid disorder",
                "None significant"
            ])}

            ${textField("Past surgeries:", "pastSurgeries")}
            ${textField("Drug history:", "drugHistory")}

            <h3>C. Personal History</h3>

            ${textField("Diet:", "diet")}
            ${textField("Appetite / Sleep:", "appetiteSleep")}
            ${textField("Bowel and bladder habits:", "bowelBladder")}

            ${checkboxField("", "addictions", [
                "Smoking",
                "Alcohol",
                "Tobacco chewing",
                "No addictions"
            ])}

            ${textField("Duration / Quantity:", "addictionDuration")}
            ${textField("Occupation:", "occupation")}

            <h3>D. Family History</h3>

            ${checkboxField("", "familyHistory", [
                "Family history of stroke",
                "Hypertension",
                "Diabetes",
                "Cardiac disease",
                "Sudden death"
            ])}

            ${textField("Details:", "familyHistoryDetails")}
        `;
    }


    // ==========================================
    // 7. SECTION II - GENERAL PHYSICAL
    // ==========================================

    function generalPhysicalSection() {
        return `

            ${textField("Pulse rate / rhythm:", "pulseRate")}
            ${textField(
                "Blood pressure (both upper limbs):",
                "bloodPressure"
            )}

            ${checkboxField("", "physicalSigns", [
                "Pallor",
                "Icterus",
                "Cyanosis",
                "Clubbing",
                "Lymphadenopathy",
                "Pedal edema"
            ])}
        `;
    }


    // ==========================================
    // 8. SECTION III - HIGHER MENTAL FUNCTION
    // ==========================================

    function mentalFunctionSection() {
        return `

            ${textField(
                "Level of consciousness — GCS (E ___ V ___ M ___):",
                "gcs"
            )}

            ${checkboxField("", "orientation", [
                "Oriented to time",
                "Oriented to place",
                "Oriented to person"
            ])}

            ${textField(
                "Attention and concentration:",
                "attentionConcentration"
            )}

            ${textField(
                "Memory — immediate / recent / remote:",
                "memory"
            )}

            ${subheading("Speech and Language", true)}

            ${checkboxField("", "fluency", [
                "Fluent",
                "Non-fluent"
            ])}

            ${checkboxField("", "comprehension", [
                "Comprehension intact",
                "Comprehension impaired"
            ])}

            ${checkboxField("", "repetition", [
                "Repetition intact",
                "Repetition impaired"
            ])}

            ${checkboxField("", "naming", [
                "Naming intact",
                "Naming impaired (anomia)"
            ])}

            ${checkboxField("", "reading", [
                "Reading intact",
                "Writing intact"
            ])}

            ${checkboxField("", "aphasia", [
                "Broca's aphasia",
                "Wernicke's aphasia",
                "Global aphasia",
                "Conduction aphasia",
                "No aphasia"
            ])}

            ${checkboxField("", "dysarthria", [
                "Dysarthria present",
                "Dysarthria absent"
            ])}

            ${subheading("Praxis, Neglect & Cognition", true)}

            ${checkboxField("", "praxis", [
                "Ideomotor apraxia",
                "Ideational apraxia",
                "No apraxia"
            ])}

            ${checkboxField("", "neglect", [
                "Visual neglect",
                "Sensory (tactile) neglect",
                "No neglect"
            ])}

            ${textField("MMSE / MoCA score:", "mmseMoca")}
            ${textField("Mood and behavior:", "moodBehavior")}
        `;
    }


    // ==========================================
    // 9. SECTION IV - CRANIAL NERVE
    // ==========================================

    function cranialNerveSection() {
        const nerves = [
            ["I", "Olfactory"],
            ["II", "Optic"],
            ["III, IV, VI", "Oculomotor / Trochlear / Abducens"],
            ["V", "Trigeminal"],
            ["VII", "Facial"],
            ["VIII", "Vestibulocochlear"],
            ["IX, X", "Glossopharyngeal / Vagus"],
            ["XI", "Accessory"],
            ["XII", "Hypoglossal"]
        ];

        let html = `
            <div class="reference-table">
            <table>
                <thead>
                    <tr><th>CN</th><th>Nerve</th><th>Findings</th></tr>
                </thead>
                <tbody>
        `;

        nerves.forEach(function (nerve, index) {
            html += `
                <tr>
                    <td>${nerve[0]}</td>
                    <td>${nerve[1]}</td>
                    <td>
                        <input
                            type="text"
                            class="table-input"
                            name="cranialNerve_${index}">
                    </td>
                </tr>
            `;
        });

        html += `</tbody></table></div>`;
        return html;
    }


    // ==========================================
    // 10. SECTION V - MOTOR SYSTEM
    // ==========================================

    function motorSection() {
        const toneRows = [
            "Elbow flexors",
            "Wrist flexors",
            "Finger flexors",
            "Hip adductors",
            "Knee extensors",
            "Ankle plantarflexors"
        ];

        const powerRows = [
            "Shoulder abductors",
            "Elbow flexors",
            "Elbow extensors",
            "Wrist extensors",
            "Finger flexors",
            "Finger abductors",
            "Hip flexors",
            "Knee extensors",
            "Knee flexors",
            "Ankle dorsiflexors",
            "Ankle plantarflexors",
            "Great toe extensors"
        ];

        const reflexRows = [
            "Biceps",
            "Triceps",
            "Supinator",
            "Knee (patellar)",
            "Ankle (achilles)",
            "Plantar response"
        ];

        const brunnstromRows = [
            "Flaccidity; no voluntary movement",
            "Minimal voluntary movement; spasticity begins to appear",
            "Voluntary control of movement synergies; spasticity marked",
            "Movement combinations that deviate from synergy emerge; spasticity declines",
            "Independence from basic synergies; more complex movement combinations",
            "Individual joint movements possible; coordination near normal; spasticity minimal"
        ];

        let html = `

            ${checkboxField("Bulk", "bulk", [
                "Normal",
                "Wasting present"
            ])}

            ${textField("", "wastingDetails")}

            ${clinicalTable(
                "Tone — Modified Ashworth Scale (0–4)",
                ["Muscle Group", "Right", "Left", "Remarks"],
                toneRows,
                "tone"
            )}

            ${clinicalTable(
                "Power — MRC Grading (0–5)",
                ["Muscle Group", "Right", "Left", "Remarks"],
                powerRows,
                "power"
            )}

            ${clinicalTable(
                "Deep Tendon Reflexes",
                ["Reflex", "Right", "Left"],
                reflexRows,
                "reflex"
            )}

            ${subheading("Brunnstrom Staging of Motor Recovery", true)}

            <div class="reference-table">
            <table>
                <thead>
                    <tr>
                        <th>Stage</th>
                        <th>Description</th>
                        <th>Upper Limb</th>
                        <th>Lower Limb</th>
                        <th>Hand</th>
                    </tr>
                </thead>
                <tbody>
        `;

        brunnstromRows.forEach(function (description, index) {
            const stage = index + 1;

            html += `
                <tr>
                    <td>${stage}</td>
                    <td>${description}</td>
                    <td><input type="checkbox" name="brunnstrom_${stage}_upper" value="checked"></td>
                    <td><input type="checkbox" name="brunnstrom_${stage}_lower" value="checked"></td>
                    <td><input type="checkbox" name="brunnstrom_${stage}_hand" value="checked"></td>
                </tr>
            `;
        });

        html += `</tbody></table></div>`;
        return html;
    }


    // ==========================================
    // 11. SECTION VI - SENSORY SYSTEM
    // ==========================================

    function sensorySection() {
        return `

            ${subheading("Superficial Sensation", true)}

            ${checkboxField("", "superficialSensation", [
                "Touch intact",
                "Pain intact",
                "Temperature intact"
            ])}

            ${textField("Deficits (site and side):", "sensoryDeficits")}

            ${subheading("Deep Sensation", true)}

            ${checkboxField("", "deepSensation", [
                "Joint position sense intact",
                "Vibration sense intact"
            ])}

            ${subheading("Cortical Sensation", true)}

            ${checkboxField("", "corticalSensation", [
                "Stereognosis intact",
                "Graphesthesia intact",
                "Two-point discrimination intact"
            ])}
        `;
    }


    // ==========================================
    // 12. SECTION VII - CEREBELLAR & GAIT
    // ==========================================

    function cerebellarSection() {
        return `

            ${checkboxField("", "cerebellarTests", [
                "Finger-nose test normal",
                "Heel-shin test normal",
                "Dysdiadochokinesia absent"
            ])}

            ${textField(
                "Trunk balance (sitting / standing):",
                "trunkBalance"
            )}

            ${checkboxField("", "gaitType", [
                "Hemiplegic gait",
                "Ataxic gait",
                "Spastic gait",
                "Not ambulant",
                "Other"
            ])}

            ${textField("Assistive device used:", "assistiveDevice")}
        `;
    }


    // ==========================================
    // 13. SECTION VIII - FUNCTIONAL SCALES
    // ==========================================

    function functionalSection() {
        const scales = [
            "NIHSS",
            "Barthel Index",
            "BBT (Box and Block Test)",
            "NHPT / NSPT (Nine-Hole Peg Test)",
            "MMSE / MoCA",
            "MMT",
            "FIM-UE",
            "Brunnstrom"
        ];

        let html = `
            <div class="reference-table">
            <table>
                <thead>
                    <tr><th>Scale</th><th>Score</th><th>Remarks</th></tr>
                </thead>
                <tbody>
        `;

        scales.forEach(function (scale, index) {
            html += `
                <tr>
                    <td>${scale}</td>
                    <td>
                        <input
                            type="text"
                            class="table-input"
                            name="functionalScore_${index}">
                    </td>
                    <td>
                        <input
                            type="text"
                            class="table-input"
                            name="functionalRemarks_${index}">
                    </td>
                </tr>
            `;
        });

        html += `</tbody></table></div>`;
        return html;
    }


    // ==========================================
    // 14. SECTION IX - INVESTIGATIONS
    // ==========================================

    function investigationsSection() {
        return `
            ${textField("Imaging (CT / MRI brain):", "imagingFindings")}
        `;
    }


    // ==========================================
    // 15. SCORE CLASSIFICATION
    // ==========================================

    function numericValue(value) {
        if (value === undefined || value === null) return null;

        const match = String(value).match(/-?\d+(\.\d+)?/);

        return match ? Number(match[0]) : null;
    }

    function classifyScale(scaleName, rawValue) {
        const valueText = String(rawValue || "").trim().toLowerCase();

        if (!valueText) return "Not entered";

        const value = numericValue(valueText);

        if (scaleName === "NIHSS") {
            if (value === null) return "Not entered";
            if (value >= 0 && value <= 5) return "Mild";
            if (value >= 6 && value <= 15) return "Moderate";
            if (value >= 16) return "Severe";
            return "Check score";
        }

        if (scaleName === "MMT") {
            if (value === null) return "Not entered";
            if (value >= 4 && value <= 5) return "Mild";
            if (value >= 3 && value < 4) return "Moderate";
            if (value >= 0 && value <= 2) return "Severe";
            return "Check score";
        }

        if (scaleName === "Brunnstrom") {
            if (value === null) return "Not entered";
            if (value >= 4 && value <= 6) return "Mild";
            if (value >= 2 && value < 4) return "Moderate";
            if (value >= 1 && value < 2) return "Severe";
            return "Check stage";
        }

        if (scaleName === "FIM-UE") {
            if (value === null) return "Not entered";
            if (value >= 50 && value <= 66) return "Mild";
            if (value >= 25 && value < 50) return "Moderate";
            if (value >= 0 && value < 25) return "Severe";
            return "Check score";
        }

        if (scaleName === "MMSE") {
            if (value === null) return "Not entered";
            if (value >= 24 && value <= 30) return "Mild";
            if (value >= 18 && value < 24) return "Moderate";
            if (value >= 0 && value < 18) return "Severe";
            return "Check score";
        }

        if (scaleName === "Barthel Index") {
            if (value === null) return "Not entered";
            if (value >= 90 && value <= 100) return "Mild";
            if (value >= 60 && value < 90) return "Moderate";
            if (value >= 0 && value < 60) return "Severe";
            return "Check score";
        }

        // BBT - Box and Block Test
        // Corrected: score 40 is included in Mild.

        if (scaleName === "BBT") {
            if (value === null) return "Not entered";
            if (value >= 40) return "Mild";
            if (value >= 15 && value < 40) return "Moderate";
            if (value >= 0 && value < 15) return "Severe";
            return "Check score";
        }

        // NHPT / NSPT - Nine-Hole Peg Test

        if (
            scaleName === "NHPT" ||
            scaleName === "NSPT" ||
            scaleName === "Nine hole peg test"
        ) {
            if (valueText.includes("unable")) return "Severe";
            if (value === null) return "Not entered";
            if (value >= 20 && value <= 50) return "Mild";
            if (value > 50 && value <= 120) return "Moderate";
            if (value > 120) return "Severe";
            return "Check score";
        }

        return "Not entered";
    }


    // ==========================================
    // 16. FUNCTIONAL SCALE RESULTS
    // ==========================================

    function getFunctionalScores() {
        const data = appData.sections[7]?.data || {};

        return {
            "NIHSS": classifyScale("NIHSS", data.functionalScore_0),
            "Barthel Index": classifyScale("Barthel Index", data.functionalScore_1),
            "BBT": classifyScale("BBT", data.functionalScore_2),
            "NHPT / NSPT": classifyScale("NHPT", data.functionalScore_3),
            "MMSE / MoCA": classifyScale("MMSE", data.functionalScore_4),
            "MMT": classifyScale("MMT", data.functionalScore_5),
            "FIM-UE": classifyScale("FIM-UE", data.functionalScore_6),
            "Brunnstrom": classifyScale("Brunnstrom", data.functionalScore_7)
        };
    }


    // ==========================================
    // 17. GAIT SEVERITY CALCULATION
    // ==========================================

    function classifyGaitSpeed(speed) {
        if (speed === null || !Number.isFinite(speed)) return null;

        if (speed < 0.25) return "Severe";
        if (speed >= 0.25 && speed <= 0.5) return "Moderate";
        if (speed > 0.75) return "Mild";

        return "Outside specified range";
    }

    function classifyCadence(cadence) {
        if (cadence === null || !Number.isFinite(cadence)) return null;

        if (cadence > 100) return "Mild";
        if (cadence >= 80 && cadence <= 100) return "Moderate";

        return "Outside specified range";
    }

    function calculateGaitSeverity(speedValue, cadenceValue) {
        const speed = numericValue(speedValue);
        const cadence = numericValue(cadenceValue);

        if (speed === null && cadence === null) {
            return "Enter speed and cadence";
        }

        const speedResult = classifyGaitSpeed(speed);
        const cadenceResult = classifyCadence(cadence);

        if (speed !== null && cadence !== null) {
            if (
                speedResult === "Outside specified range" ||
                cadenceResult === "Outside specified range"
            ) {
                return "Clinical review required";
            }

            if (speedResult === cadenceResult) {
                return speedResult;
            }

            return "Clinical review required";
        }

        const singleResult = speed !== null ? speedResult : cadenceResult;

        if (singleResult === "Outside specified range") {
            return "Clinical review required";
        }

        return singleResult;
    }


    // ==========================================
// 18. SECTION X - SUMMARY
// ==========================================

function summarySection() {
    const scores = getFunctionalScores();

    let scoreHTML = "";

    Object.keys(scores).forEach(function (name) {
        scoreHTML += `
            <div class="severity-row">
                <span>${name}</span>
                <span class="severity-result">${scores[name]}</span>
            </div>
        `;
    });

    return `

        <h3>Clinical summary:</h3>

        <div class="form-subheading">
            Clinical Severity Scales
        </div>

        <div class="severity-results">
            ${scoreHTML}
        </div>

        <div class="form-subheading">
            Gait Characteristics
        </div>

        <div class="inline-fields">
            <div class="form-field">
                <label>Speed (m/s)</label>
                <input
                    type="number"
                    name="gaitSpeed"
                    min="0"
                    step="0.01"
                    placeholder="Enter speed">
            </div>

            <div class="form-field">
                <label>Cadence (steps/min)</label>
                <input
                    type="number"
                    name="gaitCadence"
                    min="0"
                    step="1"
                    placeholder="Enter cadence">
            </div>
        </div>

        <button type="button" id="calculateGaitButton">
            Calculate Gait Severity
        </button>

        <div class="severity-results">
            <div class="severity-row">
                <span>Gait Severity</span>
                <strong id="gaitSeverityResult">
                    Not calculated
                </strong>
            </div>
        </div>

        <div class="form-subheading">
            Upper Limb Function
        </div>

        ${radioField("Grip strength", "gripStrength", [
            {
                label: "Normal / Near normal",
                value: "Normal"
            },
            {
                label: "Reduced",
                value: "Reduced"
            },
            {
                label: "Very poor",
                value: "Very poor"
            }
        ])}

        <div class="severity-results">
            <div class="severity-row">
                <span>Upper Limb Severity</span>
                <strong id="upperLimbSeverityResult">
                    Not selected
                </strong>
            </div>
        </div>

        <div class="form-field">
            <label>Final diagnosis</label>
            <textarea name="finalDiagnosis"></textarea>
        </div>
    `;
}
    // ==========================================
    // 19. SECTION CONTENT
    // ==========================================

    function getSectionHTML(index) {
        const sections = [
            historySection,
            generalPhysicalSection,
            mentalFunctionSection,
            cranialNerveSection,
            motorSection,
            sensorySection,
            cerebellarSection,
            functionalSection,
            investigationsSection,
            summarySection
        ];

        return sections[index]();
    }


    // ==========================================
    // 20. OPEN SECTION
    // ==========================================

    function openSection(index) {
        currentSection = index;

        showScreen("assessmentScreen");

        document.getElementById("sectionTitle").textContent =
            roman[index] + ". " + sectionNames[index];

        document.getElementById("sectionCounter").textContent =
            "Section " + (index + 1) + " of 10";

        document.getElementById("assessmentContent").innerHTML =
            getSectionHTML(index);

        loadSectionData();

        document.getElementById("previousButton").disabled =
            index === 0;

        document.getElementById("nextButton").textContent =
            index === 9 ? "Save Section" : "Save & Next";

        if (index === 9) {
            setupSummaryCalculations();
        }
    }


    // ==========================================
    // 21. SUMMARY CALCULATION EVENTS
    // ==========================================

    function setupSummaryCalculations() {
        const content = document.getElementById("assessmentContent");

        const speedInput = content.querySelector('[name="gaitSpeed"]');
        const cadenceInput = content.querySelector('[name="gaitCadence"]');
        const calculateButton = document.getElementById("calculateGaitButton");
        const gaitResult = document.getElementById("gaitSeverityResult");

        const gripInputs = content.querySelectorAll('[name="gripStrength"]');
        const upperResult = document.getElementById("upperLimbSeverityResult");

        function updateGaitResult() {
            const result = calculateGaitSeverity(
                speedInput.value,
                cadenceInput.value
            );

            gaitResult.textContent = result;

            const saved = appData.sections[9]?.data || {};
            saved.gaitSeverity = result;

            appData.sections[9] = {
                data: saved,
                completed: false
            };

            saveData();
        }

        calculateButton.addEventListener("click", updateGaitResult);

        function updateUpperLimbResult() {
            const selected = content.querySelector(
                '[name="gripStrength"]:checked'
            );

            let result = "Not selected";

            if (selected) {
                if (selected.value === "Normal") {
                    result = "Mild";
                } else if (selected.value === "Reduced") {
                    result = "Moderate";
                } else if (selected.value === "Very poor") {
                    result = "Severe";
                }
            }

            upperResult.textContent = result;
        }

        gripInputs.forEach(function (input) {
            input.addEventListener("change", updateUpperLimbResult);
        });

        const saved = appData.sections[9]?.data || {};

        if (saved.gaitSeverity) {
            gaitResult.textContent = saved.gaitSeverity;
        } else if (speedInput.value || cadenceInput.value) {
            gaitResult.textContent = "Not calculated";
        }

        updateUpperLimbResult();
    }


    // ==========================================
    // 22. COLLECT SECTION DATA
    // ==========================================

    function collectSectionData() {
        const container = document.getElementById("assessmentContent");
        const data = {};

        container.querySelectorAll("input, textarea, select").forEach(function (field) {

            if (field.type === "checkbox") {
                if (!data[field.name]) {
                    data[field.name] = [];
                }

                if (field.checked) {
                    data[field.name].push(field.value || "checked");
                }

            } else if (field.type === "radio") {
                if (field.checked) {
                    data[field.name] = field.value;
                } else if (!(field.name in data)) {
                    data[field.name] = "";
                }

            } else {
                data[field.name] = field.value;
            }
        });

        const previous = appData.sections[currentSection]?.data || {};

        if (currentSection === 9 && previous.gaitSeverity) {
            data.gaitSeverity = previous.gaitSeverity;
        }

        return data;
    }


    // ==========================================
    // 23. LOAD SECTION DATA
    // ==========================================

    function loadSectionData() {
        const saved = appData.sections[currentSection];

        if (!saved || !saved.data) return;

        const container = document.getElementById("assessmentContent");

        Object.keys(saved.data).forEach(function (name) {
            const fields = Array.from(
                container.querySelectorAll("[name]")
            ).filter(function (field) {
                return field.name === name;
            });

            if (fields.length === 0) return;

            const value = saved.data[name];

            if (fields[0].type === "checkbox") {
                fields.forEach(function (field) {
                    field.checked =
                        Array.isArray(value) &&
                        value.includes(field.value || "checked");
                });

            } else if (fields[0].type === "radio") {
                fields.forEach(function (field) {
                    field.checked = field.value === value;
                });

            } else {
                fields[0].value = value || "";
            }
        });
    }


    // ==========================================
    // 24. SAVE SECTION
    // ==========================================

    function saveSection() {
        appData.sections[currentSection] = {
            data: collectSectionData(),
            completed: true
        };

        saveData();
        updateProgress();
        renderSectionCards();
    }


    // ==========================================
    // 25. PATIENT DETAILS
    // ==========================================

    function showPatientDetails() {
        const summary = document.getElementById("patientSummary");
        summary.innerHTML = "";

        const grid = document.createElement("div");
        grid.className = "patient-details-grid";

        const labels = {
            name: "Name",
            ageSex: "Age / Sex",
            ipOpNo: "IP / OP No.",
            onsetDate: "Date of Onset",
            assessmentDate: "Date of Assessment",
            duration: "Post-stroke Duration",
            diagnosis: "Diagnosis",
            dominantHand: "Dominant Hand",
            referringUnit: "Referring Unit",
            bedWard: "Bed / Ward No."
        };

        Object.keys(labels).forEach(function (key) {
            const item = document.createElement("div");
            item.className = "patient-detail";

            const heading = document.createElement("strong");
            heading.textContent = labels[key];

            const value = document.createElement("span");
            value.textContent = appData.patient[key] || "-";

            item.appendChild(heading);
            item.appendChild(value);
            grid.appendChild(item);
        });

        summary.appendChild(grid);
    }


    // ==========================================
    // 26. DASHBOARD SECTIONS
    // ==========================================

    function renderSectionCards() {
        const container = document.getElementById("sectionCards");
        container.innerHTML = "";

        sectionNames.forEach(function (name, index) {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "section-card";

            const completed =
                appData.sections[index] &&
                appData.sections[index].completed;

            if (completed) {
                card.classList.add("completed");
            }

            card.innerHTML = `
                ${roman[index]}. ${name}
                <span>${completed ? "Completed" : "Not completed"}</span>
            `;

            card.addEventListener("click", function () {
                openSection(index);
            });

            container.appendChild(card);
        });
    }


    // ==========================================
    // 27. PROGRESS
    // ==========================================

    function updateProgress() {
        let completed = 0;

        for (let i = 0; i < 10; i++) {
            if (
                appData.sections[i] &&
                appData.sections[i].completed
            ) {
                completed++;
            }
        }

        document.getElementById("progressBar").style.width =
            (completed / 10 * 100) + "%";

        document.getElementById("progressText").textContent =
            completed + " of 10 sections completed";
    }


    // ==========================================
    // 28. SHOW DASHBOARD
    // ==========================================

    function showDashboard() {
        showScreen("dashboardScreen");
        showPatientDetails();
        renderSectionCards();
        updateProgress();
    }


    // ==========================================
    // 29. PATIENT REGISTRATION
    // ==========================================

    const patientForm = document.getElementById("patientForm");

    patientForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(patientForm);
        appData.patient = Object.fromEntries(formData.entries());

        saveData();
        showDashboard();
    });

    function fillPatientForm() {
        Object.keys(appData.patient).forEach(function (key) {
            const field = patientForm.elements.namedItem(key);

            if (field) {
                field.value = appData.patient[key] || "";
            }
        });
    }

    document.getElementById("editPatientButton")
        .addEventListener("click", function () {
            fillPatientForm();
            showScreen("registrationScreen");
        });


    // ==========================================
    // 30. SAVE SECTION BUTTON
    // ==========================================

    document.getElementById("saveSectionButton")
        .addEventListener("click", function () {
            saveSection();
            alert("Section saved successfully.");
        });


    // ==========================================
    // 31. NEXT BUTTON
    // ==========================================

    document.getElementById("nextButton")
        .addEventListener("click", function () {
            saveSection();

            if (currentSection < 9) {
                openSection(currentSection + 1);
            } else {
                alert("All sections saved.");
                showDashboard();
            }
        });


    // ==========================================
    // 32. PREVIOUS BUTTON
    // ==========================================

    document.getElementById("previousButton")
        .addEventListener("click", function () {
            saveSection();

            if (currentSection > 0) {
                openSection(currentSection - 1);
            }
        });


    // ==========================================
    // 33. DASHBOARD BUTTON
    // ==========================================

    document.getElementById("backDashboardButton")
        .addEventListener("click", function () {
            saveSection();
            showDashboard();
        });


    // ==========================================
    // 34. START WEBSITE
    // ==========================================

    loadData();

    if (appData.patient && appData.patient.name) {
        fillPatientForm();
        showDashboard();
    } else {
        showScreen("registrationScreen");
    }

});
