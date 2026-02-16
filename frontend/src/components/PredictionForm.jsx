import { useState } from "react";

/* =========================
   OPTIONS (Backend Values)
========================= */

const WORKCLASS_OPTIONS = [
  "Private","Self-emp-not-inc","Self-emp-inc","Federal-gov",
  "Local-gov","State-gov","Without-pay","Never-worked"
];

const EDUCATION_OPTIONS = [
  "Bachelors","Some-college","11th","HS-grad","Prof-school",
  "Assoc-acdm","Assoc-voc","9th","7th-8th","12th",
  "Masters","1st-4th","10th","Doctorate","5th-6th","Preschool"
];

const MARITAL_STATUS_OPTIONS = [
  "Married-civ-spouse","Divorced","Never-married",
  "Separated","Widowed","Married-spouse-absent",
  "Married-AF-spouse"
];

const OCCUPATION_OPTIONS = [
  "Tech-support","Craft-repair","Other-service","Sales",
  "Exec-managerial","Prof-specialty","Handlers-cleaners",
  "Machine-op-inspct","Adm-clerical","Farming-fishing",
  "Transport-moving","Priv-house-serv","Protective-serv",
  "Armed-Forces"
];

const RELATIONSHIP_OPTIONS = [
  "Wife","Own-child","Husband","Not-in-family",
  "Other-relative","Unmarried"
];

const RACE_OPTIONS = [
  "White","Asian-Pac-Islander","Amer-Indian-Eskimo",
  "Other","Black"
];

const SEX_OPTIONS = ["Female","Male"];

/* =========================
   HUMAN-READABLE LABELS
========================= */

const WORKCLASS_LABELS = {
  "Private": "Private Sector",
  "Self-emp-not-inc": "Self-Employed (Not Incorporated)",
  "Self-emp-inc": "Self-Employed (Incorporated)",
  "Federal-gov": "Federal Government",
  "Local-gov": "Local Government",
  "State-gov": "State Government",
  "Without-pay": "Without Pay",
  "Never-worked": "Never Worked"
};

const EDUCATION_LABELS = {
  "Bachelors": "Bachelor’s Degree",
  "Some-college": "Some College (No Degree)",
  "11th": "11th Grade",
  "HS-grad": "High School Graduate",
  "Prof-school": "Professional School",
  "Assoc-acdm": "Associate Degree (Academic)",
  "Assoc-voc": "Associate Degree (Vocational)",
  "9th": "9th Grade",
  "7th-8th": "7th–8th Grade",
  "12th": "12th Grade",
  "Masters": "Master’s Degree",
  "1st-4th": "1st–4th Grade",
  "10th": "10th Grade",
  "Doctorate": "Doctorate (PhD)",
  "5th-6th": "5th–6th Grade",
  "Preschool": "Preschool"
};

const MARITAL_LABELS = {
  "Married-civ-spouse": "Married (Civil Spouse)",
  "Divorced": "Divorced",
  "Never-married": "Never Married",
  "Separated": "Separated",
  "Widowed": "Widowed",
  "Married-spouse-absent": "Married (Spouse Absent)",
  "Married-AF-spouse": "Married (Armed Forces Spouse)"
};

const OCCUPATION_LABELS = {
  "Tech-support": "Technical Support",
  "Craft-repair": "Craft / Repair",
  "Other-service": "Other Services",
  "Sales": "Sales",
  "Exec-managerial": "Executive / Managerial",
  "Prof-specialty": "Professional Specialty",
  "Handlers-cleaners": "Handlers / Cleaners",
  "Machine-op-inspct": "Machine Operator / Inspector",
  "Adm-clerical": "Administrative / Clerical",
  "Farming-fishing": "Farming / Fishing",
  "Transport-moving": "Transportation / Moving",
  "Priv-house-serv": "Private Household Service",
  "Protective-serv": "Protective Services",
  "Armed-Forces": "Armed Forces"
};

const RELATIONSHIP_LABELS = {
  "Wife": "Wife",
  "Own-child": "Own Child",
  "Husband": "Husband",
  "Not-in-family": "Not in Family",
  "Other-relative": "Other Relative",
  "Unmarried": "Unmarried"
};

const RACE_LABELS = {
  "White": "White",
  "Asian-Pac-Islander": "Asian / Pacific Islander",
  "Amer-Indian-Eskimo": "American Indian",
  "Other": "Other",
  "Black": "Black"
};

/* =========================
   COMPONENT
========================= */

export default function PredictionForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    age: 37,
    workclass: "Private",
    fnlwgt: 284582,
    education: "Bachelors",
    education_num: 13,
    marital_status: "Married-civ-spouse",
    occupation: "Exec-managerial",
    relationship: "Husband",
    race: "White",
    sex: "Male",
    capital_gain: 0,
    capital_loss: 0,
    hours_per_week: 40,
    native_country: "United-States",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "number"
          ? Number(e.target.value)
          : e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(formData);
  }

  function renderOptions(options, labels) {
    return options.map((opt) => (
      <option key={opt} value={opt}>
        {labels[opt] || opt}
      </option>
    ));
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 className="section-title">Input Features</h2>

      {/* PERSONAL INFO */}
      <div className="form-section">
        <div className="form-section-title">Personal Information</div>
        <div className="form-grid">

          <div>
            <label className="label">Age</label>
            <input name="age" type="number" value={formData.age} onChange={handleChange} />
          </div>

          <div>
            <label className="label">Sex</label>
            <select name="sex" value={formData.sex} onChange={handleChange}>
              {renderOptions(SEX_OPTIONS, {})}
            </select>
          </div>

          <div>
            <label className="label">Race</label>
            <select name="race" value={formData.race} onChange={handleChange}>
              {renderOptions(RACE_OPTIONS, RACE_LABELS)}
            </select>
          </div>

        </div>
      </div>

      {/* EDUCATION & EMPLOYMENT */}
      <div className="form-section">
        <div className="form-section-title">Education & Employment</div>
        <div className="form-grid">

          <div>
            <label className="label">Education</label>
            <select name="education" value={formData.education} onChange={handleChange}>
              {renderOptions(EDUCATION_OPTIONS, EDUCATION_LABELS)}
            </select>
          </div>

          <div>
            <label className="label">Workclass</label>
            <select name="workclass" value={formData.workclass} onChange={handleChange}>
              {renderOptions(WORKCLASS_OPTIONS, WORKCLASS_LABELS)}
            </select>
          </div>

          <div>
            <label className="label">Occupation</label>
            <select name="occupation" value={formData.occupation} onChange={handleChange}>
              {renderOptions(OCCUPATION_OPTIONS, OCCUPATION_LABELS)}
            </select>
          </div>

          <div>
            <label className="label">Marital Status</label>
            <select name="marital_status" value={formData.marital_status} onChange={handleChange}>
              {renderOptions(MARITAL_STATUS_OPTIONS, MARITAL_LABELS)}
            </select>
          </div>

          <div>
            <label className="label">Relationship</label>
            <select name="relationship" value={formData.relationship} onChange={handleChange}>
              {renderOptions(RELATIONSHIP_OPTIONS, RELATIONSHIP_LABELS)}
            </select>
          </div>

          <div>
            <label className="label">Hours per Week</label>
            <input name="hours_per_week" type="number" value={formData.hours_per_week} onChange={handleChange} />
          </div>

        </div>
      </div>

      {/* FINANCIAL */}
      <div className="form-section">
        <div className="form-section-title">Financial Indicators</div>
        <div className="form-grid">
          
          <div>
  <label className="label tooltip">
    Capital Gain
    <span className="tooltip-text">
      Profit earned from selling assets such as stocks or property.
      High capital gains strongly correlate with higher income classification.
    </span>
  </label>

  <input
    name="capital_gain"
    type="number"
    value={formData.capital_gain}
    onChange={handleChange}
  />
</div>
          <div>
  <label className="label tooltip">
    Capital Loss
    <span className="tooltip-text">
      Financial losses from investments or asset sales.
      Losses may offset gains and influence taxable income.
    </span>
  </label>

  <input
    name="capital_loss"
    type="number"
    value={formData.capital_loss}
    onChange={handleChange}
  />
</div>



        </div>
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Predicting..." : "Predict Income"}
      </button>
    </form>
  );
}
