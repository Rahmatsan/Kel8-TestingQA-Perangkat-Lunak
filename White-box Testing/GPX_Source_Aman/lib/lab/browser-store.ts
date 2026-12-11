"use client";
// Browser-only, data dummy tersimpan di localStorage pengguna, tidak ada backend Supabase.
import {EXAMPLE_QUIZZES,type Quiz,type Attempt,type Attendance,type Movement} from "./domain";
const PREFIX="gpx-whitebox-local-v2:";
function read<T>(key:string,fallback:T):T{
 if(typeof window==="undefined")return fallback;
 try{const value=localStorage.getItem(PREFIX+key);return value?JSON.parse(value) as T:fallback;}catch{return fallback;}
}
function write<T>(key:string,value:T):void{
 if(typeof window==="undefined")return;
 localStorage.setItem(PREFIX+key,JSON.stringify(value));
}
export const getQuizzes=()=>read<Quiz[]>("quizzes",EXAMPLE_QUIZZES);
export const setQuizzes=(rows:Quiz[])=>write("quizzes",rows);
export const getAttempts=()=>read<Attempt[]>("attempts",[]);
export const setAttempts=(rows:Attempt[])=>write("attempts",rows);
export const getAttendance=()=>read<Attendance[]>("attendance",[]);
export const setAttendance=(rows:Attendance[])=>write("attendance",rows);
export const getMovements=()=>read<Movement[]>("movements",[]);
export const setMovements=(rows:Movement[])=>write("movements",rows);
export const getRole=()=>read<string>("role","viewer");
export const setRole=(role:string)=>write("role",role);
export function resetDemo():void{for(const key of ["quizzes","attempts","attendance","movements","security","tickets","leave","candidates","orders","bins","counts","transfers","inspection","overtimeRequests","role"])localStorage.removeItem(PREFIX+key);}

import type {SecurityEvent} from "./security";
export const getSecurityEvents=()=>read<SecurityEvent[]>("security",[]);
export const setSecurityEvents=(rows:SecurityEvent[])=>write("security",rows);

import type {Ticket} from "./ticket";
export const getTickets=()=>read<Ticket[]>("tickets",[]);
export const setTickets=(rows:Ticket[])=>write("tickets",rows);

import type {LeaveRequest} from "./leave";
import type {Candidate} from "./candidates";
export const getLeaveRequests=()=>read<LeaveRequest[]>("leave",[]);
export const setLeaveRequests=(rows:LeaveRequest[])=>write("leave",rows);
export const getCandidates=()=>read<Candidate[]>("candidates",[]);
export const setCandidates=(rows:Candidate[])=>write("candidates",rows);

import {SEED_ORDERS,type Order} from "./orders";
export const getOrders=()=>read<Order[]>("orders",SEED_ORDERS);
export const setOrders=(rows:Order[])=>write("orders",rows);

import {INITIAL_BINS,type Bin,type CountResult,type BinTransfer} from "./inventory";
export const getBins=()=>read<Bin[]>("bins",INITIAL_BINS);
export const setBins=(rows:Bin[])=>write("bins",rows);
export const getCounts=()=>read<CountResult[]>("counts",[]);
export const setCounts=(rows:CountResult[])=>write("counts",rows);
export const getTransfers=()=>read<BinTransfer[]>("transfers",[]);
export const setTransfers=(rows:BinTransfer[])=>write("transfers",rows);

import type {Inspection} from "./inspection";
export const getInspections=()=>read<Inspection[]>("inspection",[]);
export const setInspections=(rows:Inspection[])=>write("inspection",rows);

import type {OvertimeRequest} from "./overtime-approval";
export const getOvertimeRequests=()=>read<OvertimeRequest[]>("overtimeRequests",[]);
export const setOvertimeRequests=(rows:OvertimeRequest[])=>write("overtimeRequests",rows);
