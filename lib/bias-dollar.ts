export interface BiasDollarMetric {
  attribute: string
  rejectedApplicants: number
  approvalGap: number
  revenueLoss: number
  potentialFine: number
  brandDamage: string
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical'
  affectedCitizens: number
  color: string
}
export const biasDollarData: BiasDollarMetric[] = [
  {attribute:'Gender',rejectedApplicants:420,approvalGap:18.5,revenueLoss:5.2,potentialFine:2.0,brandDamage:'Severe',riskLevel:'Critical',affectedCitizens:42000,color:'#06B6D4'},
  {attribute:'Race/Caste',rejectedApplicants:680,approvalGap:24.3,revenueLoss:8.7,potentialFine:3.5,brandDamage:'Severe',riskLevel:'Critical',affectedCitizens:68000,color:'#EF4444'},
  {attribute:'Region',rejectedApplicants:310,approvalGap:12.8,revenueLoss:3.9,potentialFine:1.2,brandDamage:'Moderate',riskLevel:'High',affectedCitizens:31000,color:'#F59E0B'},
  {attribute:'Disability',rejectedApplicants:145,approvalGap:9.2,revenueLoss:1.8,potentialFine:0.8,brandDamage:'Moderate',riskLevel:'High',affectedCitizens:14500,color:'#8B5CF6'},
  {attribute:'Age',rejectedApplicants:220,approvalGap:7.5,revenueLoss:2.7,potentialFine:0.5,brandDamage:'Low',riskLevel:'Medium',affectedCitizens:22000,color:'#22C55E'},
]
export const getTotalImpact = () => ({
  totalRejected: biasDollarData.reduce((s,b)=>s+b.rejectedApplicants,0),
  totalRevenueLoss: biasDollarData.reduce((s,b)=>s+b.revenueLoss,0),
  totalFines: biasDollarData.reduce((s,b)=>s+b.potentialFine,0),
  totalCitizens: biasDollarData.reduce((s,b)=>s+b.affectedCitizens,0),
})
export const getImpactBreakdown = () => biasDollarData.map(b=>({attribute:b.attribute,revenue:b.revenueLoss,fines:b.potentialFine,operational:+(b.revenueLoss*0.15).toFixed(2),color:b.color}))
