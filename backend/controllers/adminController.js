import User from "../models/User.js";
import Application from "../models/Application.js";
import Consultation from "../models/Consultation.js";
import ContactMessage from "../models/ContactMessage.js";

export async function dashboardStats(_req,res,next) {
 try {
  const [users,applications,pendingApplications,consultations,pendingConsultations,messages] = await Promise.all([
   User.countDocuments(), Application.countDocuments(), Application.countDocuments({status:{$in:["Submitted","Documents Verification","Documents Verified","Under Review"]}}),
   Consultation.countDocuments(), Consultation.countDocuments({status:"Pending"}), ContactMessage.countDocuments()
  ]);
  res.json({users,applications,pendingApplications,consultations,pendingConsultations,messages});
 } catch(e){next(e);}
}
export async function listUsers(_req,res,next) {
 try { const users=await User.find().select("-password").sort({createdAt:-1}); res.json({users}); } catch(e){next(e);}
}
export async function listApplications(_req,res,next) {
 try { const applications=await Application.find().populate("userId","firstName lastName email").sort({createdAt:-1}); res.json({applications}); } catch(e){next(e);}
}
export async function updateApplicationStatus(req,res,next) {
 try {
  const allowed=["Submitted","Documents Verification","Documents Verified","Under Review","Approved","Rejected","Completed"];
  const {status,note}=req.body;
  if(!allowed.includes(status)) return res.status(400).json({message:"Invalid application status."});
  const application=await Application.findById(req.params.id);
  if(!application) return res.status(404).json({message:"Application not found."});
  application.status=status;
  application.latestUpdate=note?.trim() || `Application status updated to ${status}.`;
  application.statusHistory.push({status,note:application.latestUpdate,updatedBy:req.user._id});
  await application.save();
  res.json({message:"Application status updated.",application});
 } catch(e){next(e);}
}
export async function listConsultations(_req,res,next) {
 try { res.json({bookings:await Consultation.find().populate("userId","firstName lastName email").sort({createdAt:-1})}); } catch(e){next(e);}
}
export async function updateConsultation(req,res,next) {
 try {
  const {status}=req.body;
  if(!["Pending","Confirmed","Declined","Cancelled"].includes(status)) return res.status(400).json({message:"Invalid consultation status."});
  const booking=await Consultation.findById(req.params.id);
  if(!booking) return res.status(404).json({message:"Consultation not found."});
  booking.status=status; booking.confirmedByAdmin=status==="Confirmed";
  booking.latestUpdate=`Consultation ${status.toLowerCase()} by admin.`;
  await booking.save(); res.json({message:"Consultation updated.",booking});
 } catch(e){next(e);}
}
export async function listMessages(_req,res,next) {
 try { res.json({messages:await ContactMessage.find().sort({createdAt:-1})}); } catch(e){next(e);}
}
