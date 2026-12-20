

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

            ${subheading("Orientation", true)}

            <div class="inline-fields">

                ${selectField("Time", "orientationTime", [
                    "Oriented",
                    "Not Oriented"
                ])}

                ${selectField("Place", "orientationPlace", [
                    "Oriented",
                    "Not Oriented"
                ])}

                ${selectField("Person", "orientationPerson", [
                    "Oriented",
                    "Not Oriented"
                ])}

            </div>

            ${textField(
                "Attention and concentration:",
                "attentionConcentration"
            )}

            ${subheading("Memory", true)}

            <div class="inline-fields">

                ${selectField("Immediate", "memoryImmediate", [
                    "Intact",
                    "Not Intact"
                ])}

                ${selectField("Recent", "memoryRecent", [
                    "Intact",
                    "Not Intact"
                ])}

                ${selectField("Remote", "memoryRemote", [
                    "Intact",
                    "Not Intact"
                ])}

            </div>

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
                "Spasticity – Modified Ashworth Scale (0–4)",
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

            ${selectField("Touch", "superficialTouch", [
                "Intact",
                "Impaired",
                "Absent"
            ])}

            ${selectField("Pain", "superficialPain", [
                "Intact",
                "Impaired",
                "Absent"
            ])}

            ${selectField("Temperature", "superficialTemperature", [
                "Intact",
                "Impaired",
                "Absent"
            ])}

            ${textField("Deficits (site and side):", "sensoryDeficits")}

            ${subheading("Deep Sensation", true)}

            ${selectField("Joint Position Sense", "jointPositionSense", [
                "Intact",
                "Impaired",
                "Absent"
            ])}

            ${selectField("Vibration Sense", "vibrationSense", [
                "Intact",
                "Impaired",
                "Absent"
            ])}

            ${subheading("Cortical Sensation", true)}

            ${selectField("Stereognosis", "stereognosis", [
                "Intact",
                "Impaired",
                "Absent"
            ])}

            ${selectField("Graphesthesia", "graphesthesia", [
                "Intact",
                "Impaired",
                "Absent"
            ])}

            ${selectField("Two-Point Discrimination", "twoPointDiscrimination", [
                "Intact",
                "Impaired",
                "Absent"
            ])}
        `;
    }


    // ==========================================
    // 12. SECTION VII - CEREBELLAR & GAIT
    // ==========================================

    function cerebellarSection() {
        return `

            ${subheading("Cerebellar Tests", true)}

            <div class="reference-table">
                <table>
                    <thead>
                        <tr>
                            <th>Test</th>
                            <th>Right</th>
                            <th>Left</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Finger-Nose Test</td>
                            <td>
                                <select name="cerebellarFingerNoseRight">
                                    <option value="">Select</option>
                                    <option>Normal</option>
                                    <option>Abnormal</option>
                                    <option>Not Elicitable</option>
                                </select>
                            </td>
                            <td>
                                <select name="cerebellarFingerNoseLeft">
                                    <option value="">Select</option>
                                    <option>Normal</option>
                                    <option>Abnormal</option>
                                    <option>Not Elicitable</option>
                                </select>
                            </td>
                        </tr>

                        <tr>
                            <td>Heel-Shin Test</td>
                            <td>
                                <select name="cerebellarHeelShinRight">
                                    <option value="">Select</option>
                                    <option>Normal</option>
                                    <option>Abnormal</option>
                                    <option>Not Elicitable</option>
                                </select>
                            </td>
                            <td>
                                <select name="cerebellarHeelShinLeft">
                                    <option value="">Select</option>
                                    <option>Normal</option>
                                    <option>Abnormal</option>
                                    <option>Not Elicitable</option>
                                </select>
                            </td>
                        </tr>

                        <tr>
                            <td>Dysdiadochokinesia</td>
                            <td>
                                <select name="cerebellarDysdiadochokinesiaRight">
                                    <option value="">Select</option>
                                    <option>Normal</option>
                                    <option>Abnormal</option>
                                    <option>Not Elicitable</option>
                                </select>
                            </td>
                            <td>
                                <select name="cerebellarDysdiadochokinesiaLeft">
                                    <option value="">Select</option>
                                    <option>Normal</option>
                                    <option>Abnormal</option>
                                    <option>Not Elicitable</option>
                                </select>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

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
                    <tr>
                        <th>Scale</th>
                        <th>Score</th>
                        <th>Remarks</th>
                    </tr>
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
        // Score 40 is included in Mild.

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

            ${selectField("Ambulation", "ambulationStatus", [
                "Ambulant",
                "Not Ambulant"
            ])}

            <div id="gaitAmbulantFields" class="gait-ambulant-fields hidden">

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

                ${selectField("Stride Length", "strideLength", [
                    "Normal",
                    "Abnormal"
                ])}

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
    // 20. COLLECT FORM DATA
    // ==========================================

    function collectSectionData() {
        const form = document.getElementById("assessmentForm");
        const data = {};

        if (!form) return data;

        const elements = form.querySelectorAll("[name]");

        elements.forEach(function (element) {
            const name = element.name;

            if (element.type === "checkbox") {
                if (!Array.isArray(data[name])) {
                    data[name] = [];
                }

                if (element.checked) {
                    data[name].push(element.value);
                }
            } 
            else if (element.type === "radio") {
                if (element.checked) {
                    data[name] = element.value;
                } else if (!(name in data)) {
                    data[name] = "";
                }
            } 
            else {
                data[name] = element.value;
            }
        });

        return data;
    }


    // ==========================================
    // 21. LOAD SECTION DATA
    // ==========================================

    function loadSectionData(index) {
        const savedData = appData.sections[index]?.data || {};
        const form = document.getElementById("assessmentForm");

        if (!form) return;

        form.querySelectorAll("[name]").forEach(function (element) {
            const value = savedData[element.name];

            if (element.type === "checkbox") {
                element.checked =
                    Array.isArray(value) && value.includes(element.value);
            } 
            else if (element.type === "radio") {
                element.checked = value === element.value;
            } 
            else if (value !== undefined && value !== null) {
                element.value = value;
            }
        });
    }


    // ==========================================
    // 22. SAVE SECTION
    // ==========================================

    function saveSection() {
        appData.sections[currentSection] = {
            data: collectSectionData(),
            completed: true
        };

        saveData();
        updateDashboard();

        return true;
    }


    // ==========================================
    // 23. GAIT AND SUMMARY CALCULATIONS
    // ==========================================

    function setupSummaryCalculations() {
        const ambulation = document.querySelector(
            '[name="ambulationStatus"]'
        );

        const gaitFields = document.getElementById(
            "gaitAmbulantFields"
        );

        const calculateButton = document.getElementById(
            "calculateGaitButton"
        );

        const gaitResult = document.getElementById(
            "gaitSeverityResult"
        );

        const gripResult = document.getElementById(
            "upperLimbSeverityResult"
        );

        if (!ambulation || !gaitFields) return;

        function updateGaitVisibility() {
            if (ambulation.value === "Ambulant") {
                gaitFields.classList.remove("hidden");
            } else {
                gaitFields.classList.add("hidden");
            }
        }

        ambulation.addEventListener("change", updateGaitVisibility);
        updateGaitVisibility();

        if (gaitResult) {
            const savedGait = appData.sections[9]?.data?.gaitSeverity;

            if (savedGait) {
                gaitResult.textContent = savedGait;
            }
        }

        if (calculateButton) {
            calculateButton.addEventListener("click", function () {
                const speed = document.querySelector(
                    '[name="gaitSpeed"]'
                )?.value;

                const cadence = document.querySelector(
                    '[name="gaitCadence"]'
                )?.value;

                const result = calculateGaitSeverity(speed, cadence);

                if (gaitResult) {
                    gaitResult.textContent = result;
                }

                const data = collectSectionData();
                data.gaitSeverity = result;

                appData.sections[9] = {
                    data: data,
                    completed: true
                };

                saveData();
            });
        }

        const gripOptions = document.querySelectorAll(
            '[name="gripStrength"]'
        );

        gripOptions.forEach(function (option) {
            option.addEventListener("change", function () {
                if (!gripResult) return;

                if (option.value === "Normal") {
                    gripResult.textContent = "Mild";
                } else if (option.value === "Reduced") {
                    gripResult.textContent = "Moderate";
                } else if (option.value === "Very poor") {
                    gripResult.textContent = "Severe";
                }
            });
        });

        const selectedGrip = document.querySelector(
            '[name="gripStrength"]:checked'
        );

        if (selectedGrip && gripResult) {
            if (selectedGrip.value === "Normal") {
                gripResult.textContent = "Mild";
            } else if (selectedGrip.value === "Reduced") {
                gripResult.textContent = "Moderate";
            } else {
                gripResult.textContent = "Severe";
            }
        }
    }


    // ==========================================
    // 24. OPEN ASSESSMENT SECTION
    // ==========================================

    function openSection(index) {
        if (index < 0 || index >= sectionNames.length) return;

        currentSection = index;

        document.getElementById("sectionTitle").textContent =
            "SECTION " + roman[index] + " – " + sectionNames[index];

        document.getElementById("sectionCounter").textContent =
            "Section " + (index + 1) + " of 10";

        document.getElementById("assessmentContent").innerHTML =
            getSectionHTML(index);

        loadSectionData(index);

        showScreen("assessmentScreen");

        setupSummaryCalculations();

        document.getElementById("previousButton").disabled =
            index === 0;

        document.getElementById("nextButton").textContent =
            index === 9 ? "Save & Dashboard" : "Save & Next";
    }


    // ==========================================
    // 25. PATIENT SUMMARY
    // ==========================================

    function updatePatientSummary() {
        const container = document.getElementById("patientSummary");

        if (!container) return;

        const fields = [
            ["Name", "name"],
            ["Age / Sex", "ageSex"],
            ["IP / OP No.", "ipOpNo"],
            ["Date of Onset", "onsetDate"],
            ["Date of Assessment", "assessmentDate"],
            ["Post-stroke Duration", "duration"],
            ["Diagnosis", "diagnosis"],
            ["Dominant Hand", "dominantHand"],
            ["Referring Unit", "referringUnit"],
            ["Bed / Ward No.", "bedWard"]
        ];

        container.innerHTML = "";

        fields.forEach(function (field) {
            const item = document.createElement("p");
            const label = document.createElement("strong");

            label.textContent = field[0] + ": ";

            item.appendChild(label);
            item.appendChild(
                document.createTextNode(appData.patient[field[1]] || "—")
            );

            container.appendChild(item);
        });
    }


    // ==========================================
    // 26. UPDATE DASHBOARD
    // ==========================================

    function updateDashboard() {
        const cards = document.getElementById("sectionCards");

        if (!cards) return;

        cards.innerHTML = "";

        let completedCount = 0;

        sectionNames.forEach(function (name, index) {
            const completed =
                appData.sections[index]?.completed === true;

            if (completed) completedCount++;

            const button = document.createElement("button");

            button.type = "button";
            button.className = "section-card";

            button.innerHTML = `
                <strong>SECTION ${roman[index]}</strong>
                <span>${name}</span>
                <small>${completed ? "Completed" : "Not completed"}</small>
            `;

            button.addEventListener("click", function () {
                openSection(index);
            });

            cards.appendChild(button);
        });

        const progress = (completedCount / 10) * 100;

        document.getElementById("progressBar").style.width =
            progress + "%";

        document.getElementById("progressText").textContent =
            completedCount + " of 10 sections completed";

        updatePatientSummary();
    }


    // ==========================================
    // 27. APPLICATION INITIALISATION
    // ==========================================

    document.addEventListener("DOMContentLoaded", function () {

        loadData();

        const patientForm = document.getElementById("patientForm");

        // Patient registration

        patientForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const formData = new FormData(patientForm);

            appData.patient = {};

            formData.forEach(function (value, key) {
                appData.patient[key] = value;
            });

            saveData();

            updateDashboard();

            showScreen("dashboardScreen");
        });


        // Edit patient details

        document.getElementById("editPatientButton")
            .addEventListener("click", function () {

                Object.keys(appData.patient).forEach(function (key) {
                    const field = patientForm.elements.namedItem(key);

                    if (field) {
                        field.value = appData.patient[key];
                    }
                });

                showScreen("registrationScreen");
            });


        // Save section

        document.getElementById("saveSectionButton")
            .addEventListener("click", function () {

                saveSection();

                alert("Section saved successfully.");
            });


        // Next section

        document.getElementById("nextButton")
            .addEventListener("click", function () {

                saveSection();

                if (currentSection < 9) {
                    openSection(currentSection + 1);
                } else {
                    updateDashboard();
                    showScreen("dashboardScreen");
                }
            });


        // Previous section

        document.getElementById("previousButton")
            .addEventListener("click", function () {

                saveSection();

                if (currentSection > 0) {
                    openSection(currentSection - 1);
                }
            });


        // Return to dashboard

        document.getElementById("backDashboardButton")
            .addEventListener("click", function () {

                saveSection();

                updateDashboard();

                showScreen("dashboardScreen");
            });


        // Initial screen

        if (appData.patient && Object.keys(appData.patient).length > 0) {
            updateDashboard();
            showScreen("dashboardScreen");
        } else {
            showScreen("registrationScreen");
        }

    });
