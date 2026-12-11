// Rekrutmen dummy; tidak memuat nama/identitas calon karyawan nyata.
export type CandidateStatus="SCREENING"|"INTERVIEW"|"APPROVED"|"REJECTED";
export type Candidate={id:string;label:string;role:string;status:CandidateStatus;createdAt:string};
export const CANDIDATE_STATES:CandidateStatus[]=["SCREENING","INTERVIEW","APPROVED","REJECTED"];
export function addCandidate(rows:Candidate[],next:Candidate):Candidate[]{
 if(!/^SIM-C[0-9]{2,6}$/.test(next.id))throw Error("ID kandidat wajib berupa SIM-C01.");
 if(next.label.trim().length<3||next.label.length>60)throw Error("Nama alias dummy harus 3–60 karakter.");
 if(!next.role.trim())throw Error("Role wajib diisi.");
 if(next.status!=="SCREENING")throw Error("Kandidat baru masuk SCREENING.");
 if(rows.some(r=>r.id===next.id))throw Error("ID kandidat sudah digunakan.");
 return [...rows,next];
}
export function advanceCandidate(rows:Candidate[],id:string,nextStatus:CandidateStatus):Candidate[]{
 const candidate=rows.find(r=>r.id===id);
 if(!candidate)throw Error("Kandidat tidak ditemukan.");
 const allowed:Record<CandidateStatus,CandidateStatus[]>={SCREENING:["INTERVIEW","REJECTED"],INTERVIEW:["APPROVED","REJECTED"],APPROVED:[],REJECTED:[]};
 if(!allowed[candidate.status].includes(nextStatus))throw Error("Transisi status tidak diizinkan.");
 return rows.map(r=>r.id===id?{...r,status:nextStatus}:r);
}
export function filterCandidates(rows:Candidate[],query:string,status:string):Candidate[]{
 const q=query.trim().toLowerCase();
 return rows.filter(c=>(!status||c.status===status)&&(!q||[c.id,c.label,c.role].some(x=>x.toLowerCase().includes(q))));
}
export function candidateSummary(rows:Candidate[]){
 return {total:rows.length,screening:rows.filter(x=>x.status==="SCREENING").length,interview:rows.filter(x=>x.status==="INTERVIEW").length,approved:rows.filter(x=>x.status==="APPROVED").length,rejected:rows.filter(x=>x.status==="REJECTED").length};
}
