/**
 * Where each statement's full brief and datasets live.
 * `file` is the README served from /public/problem-statements/<file>.md;
 * `zip` is the statement's complete folder (README, data, baseline, scorer,
 * sample submissions), served from /public/packs/.
 */
export const statementFiles = {
  'BFSI-01': { file: 'B1', zip: '/packs/B1_Smart_Data_Masking_PII.zip' },
  'BFSI-02': { file: 'B2', zip: '/packs/B2_Life_Insurance_Needs_Finder.zip' },
  'HC-01': { file: 'H1', zip: '/packs/H1_OPD_Triage_Assistant.zip' },
  'HC-02': { file: 'H2', zip: '/packs/H2_Discharge_Summary_to_Care_Plan.zip' },
  'HC-03': { file: 'H3', zip: '/packs/H3_30Day_Readmission_Risk.zip' },
  'HC-04': { file: 'H4', zip: '/packs/H4_Medication_Safety_Checker.zip' },
  'HC-05': { file: 'H5', zip: '/packs/H5_Frontline_Health_Worker_Companion.zip' },
  'RT-01': { file: 'R1', zip: '/packs/R1_Phantom_StockOut_Detector.zip' },
  'RT-02': { file: 'R2', zip: '/packs/R2_Returns_Fraud_vs_Genuine_Grievance.zip' },
  'RT-03': { file: 'R3', zip: '/packs/R3_Grounded_Shopping_Assistant.zip' },
  'RT-04': { file: 'R4', zip: '/packs/R4_New_Product_Demand_Forecasting.zip' },
  'RT-05': { file: 'R5', zip: '/packs/R5_Voice_of_Store_Engine.zip' },
}
