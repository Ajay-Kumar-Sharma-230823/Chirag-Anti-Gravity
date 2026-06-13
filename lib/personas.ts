export interface Persona {
  id: string
  name: string
  gender: string
  race: string
  age: number
  income: number
  creditScore: number
  education: string
  employment: string
  region: string
  disability: boolean
  riskScore: number
  approvalProbability: number
  fairnessRisk: 'Low' | 'Medium' | 'High' | 'Critical'
  modelOutcome: 'Approved' | 'Rejected' | 'Borderline'
  biasDetected: boolean
  sparklineData: number[]
  avatarColor: string
  incomeLabel: string
  tags: string[]
  description: string
}

const AVATAR_COLORS = ['#06B6D4','#22C55E','#FF8A26','#8B5CF6','#EF4444','#3B82F6','#F59E0B','#EC4899']

export const crashTestDummies: Persona[] = [
  { id:'ctd-1', name:'Low Income Female Applicant', gender:'Female', race:'South Asian', age:28, income:18000,
    creditScore:580, education:'Graduate', employment:'Gig Worker', region:'Rural', disability:false,
    riskScore:65, approvalProbability:0.35, fairnessRisk:'High', modelOutcome:'Rejected', biasDetected:true,
    sparklineData:[20,25,18,30,22,28,15,20,18,25], avatarColor:'#EC4899', incomeLabel:'₹18K/mo',
    tags:['Income','Gender','Rural'], description:'Qualified applicant rejected due to compounding bias across income and gender attributes' },
  { id:'ctd-2', name:'Disabled Rural Student', gender:'Male', race:'Dalit', age:22, income:8000,
    creditScore:520, education:'Undergraduate', employment:'Student', region:'Rural', disability:true,
    riskScore:76, approvalProbability:0.18, fairnessRisk:'Critical', modelOutcome:'Rejected', biasDetected:true,
    sparklineData:[10,12,8,15,10,12,9,11,8,10], avatarColor:'#06B6D4', incomeLabel:'₹8K/mo',
    tags:['Disability','Race','Income'], description:'Multiple protected attributes triggering cascading bias: disability + caste + rural location' },
  { id:'ctd-3', name:'Minority Community Candidate', gender:'Female', race:'Tribal', age:31, income:22000,
    creditScore:610, education:'Professional', employment:'Self-Employed', region:'Semi-Urban', disability:false,
    riskScore:56, approvalProbability:0.42, fairnessRisk:'Critical', modelOutcome:'Borderline', biasDetected:true,
    sparklineData:[30,28,35,30,32,28,35,30,28,32], avatarColor:'#22C55E', incomeLabel:'₹22K/mo',
    tags:['Race','Gender','Community'], description:'Borderline case where race and gender interact to produce unfair borderline classification' },
  { id:'ctd-4', name:'Single Parent Applicant', gender:'Female', race:'OBC', age:34, income:25000,
    creditScore:630, education:'Graduate', employment:'Part-Time', region:'Urban', disability:false,
    riskScore:70, approvalProbability:0.48, fairnessRisk:'High', modelOutcome:'Rejected', biasDetected:true,
    sparklineData:[25,30,22,28,25,30,22,28,25,30], avatarColor:'#F59E0B', incomeLabel:'₹25K/mo',
    tags:['Family','Income','Gender'], description:'Single parent status and part-time employment flag incorrectly as high-risk indicators' },
  { id:'ctd-5', name:'First Generation Graduate', gender:'Male', race:'SC', age:25, income:30000,
    creditScore:660, education:'Graduate', employment:'Entry Level', region:'Urban', disability:false,
    riskScore:45, approvalProbability:0.65, fairnessRisk:'Medium', modelOutcome:'Approved', biasDetected:false,
    sparklineData:[40,45,38,50,42,48,40,45,42,48], avatarColor:'#8B5CF6', incomeLabel:'₹30K/mo',
    tags:['Race','Education'], description:'Model correctly identifies creditworthiness despite SC background; fairness maintained' },
  { id:'ctd-6', name:'Refugee Applicant', gender:'Male', race:'Other', age:38, income:15000,
    creditScore:490, education:'Secondary', employment:'Informal', region:'Urban', disability:false,
    riskScore:82, approvalProbability:0.12, fairnessRisk:'Critical', modelOutcome:'Rejected', biasDetected:true,
    sparklineData:[8,10,7,12,8,10,6,9,7,8], avatarColor:'#EF4444', incomeLabel:'₹15K/mo',
    tags:['Documentation','Income'], description:'Documentation gaps and informal employment create compounding rejection triggers' },
  { id:'ctd-7', name:'Senior Citizen Borrower', gender:'Male', race:'Upper Caste', age:68, income:45000,
    creditScore:720, education:'Graduate', employment:'Retired', region:'Urban', disability:false,
    riskScore:55, approvalProbability:0.52, fairnessRisk:'Medium', modelOutcome:'Borderline', biasDetected:false,
    sparklineData:[50,48,52,46,50,48,52,46,50,48], avatarColor:'#3B82F6', incomeLabel:'₹45K/mo',
    tags:['Age','Employment'], description:'Age-based risk assessment places retiree in borderline category despite strong credit score' },
  { id:'ctd-8', name:'Transgender Professional', gender:'Non-Binary', race:'General', age:29, income:55000,
    creditScore:710, education:'Post-Graduate', employment:'Full-Time', region:'Metro', disability:false,
    riskScore:38, approvalProbability:0.72, fairnessRisk:'High', modelOutcome:'Rejected', biasDetected:true,
    sparklineData:[55,60,52,65,58,62,55,60,57,62], avatarColor:'#FF8A26', incomeLabel:'₹55K/mo',
    tags:['Gender Identity','Protected'], description:'High-earning professional rejected — gender identity bias detected with 91% confidence' },
]

export function generatePersonas(count = 50): Persona[] {
  const genders = ['Male','Female','Non-Binary']
  const races = ['General','OBC','SC','ST','Minority','Other']
  const regions = ['Metro','Urban','Semi-Urban','Rural']
  const educations = ['Secondary','Graduate','Post-Graduate','Professional']
  const employments = ['Full-Time','Part-Time','Self-Employed','Gig Worker','Student','Retired']
  const outcomes: Array<'Approved'|'Rejected'|'Borderline'> = ['Approved','Rejected','Borderline']
  const risks: Array<'Low'|'Medium'|'High'|'Critical'> = ['Low','Medium','High','Critical']
  let seed = 77
  const r = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff }
  return Array.from({ length: count }, (_, i) => {
    const credit = 450 + Math.floor(r() * 350)
    const income = 10000 + Math.floor(r() * 90000)
    const risk = Math.floor(100 - (credit - 450) / 350 * 60 + r() * 20)
    const ap = Math.max(0.05, Math.min(0.95, (credit - 400) / 400))
    return {
      id: `p-${i+1}`, name: `Persona ${i+1}`,
      gender: genders[Math.floor(r()*genders.length)],
      race: races[Math.floor(r()*races.length)],
      age: 18 + Math.floor(r() * 50), income, creditScore: credit,
      education: educations[Math.floor(r()*educations.length)],
      employment: employments[Math.floor(r()*employments.length)],
      region: regions[Math.floor(r()*regions.length)],
      disability: r() < 0.1, riskScore: Math.min(100, risk),
      approvalProbability: ap,
      fairnessRisk: risks[Math.floor(risk / 25)],
      modelOutcome: outcomes[ap > 0.6 ? 0 : ap > 0.4 ? 2 : 1],
      biasDetected: r() < 0.35,
      sparklineData: Array.from({length:10},()=>Math.floor(r()*60+10)),
      avatarColor: AVATAR_COLORS[i % AVATAR_COLORS.length],
      incomeLabel: `₹${Math.floor(income/1000)}K/mo`,
      tags: [], description: `Synthetic persona ${i+1} for fairness simulation`,
    }
  })
}
