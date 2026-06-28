import  mongoose, { Schema, Document } from "mongoose";

export interface ITechnicalQuestion {
    question: string;
    intention: string;
    answer: string;
}

export interface IBehavioralQuestion {
    question: string;
    intention: string;
    answer: string;
}

export interface ISkillGap {
    skill: string;
    severity: "low" | "medium" | "high";
}

export interface IPreparationPlan {
    day: number;
    focus: string;
    tasks: string[];
}

export interface IInterviewReport extends Document {
    user: mongoose.Types.ObjectId;
    title: string;
    jobDescription: string;
    resume: string;
    selfDescription: string;
    matchScore: number;
    technicalQuestions: ITechnicalQuestion[];
    behaviorQuestions: IBehavioralQuestion[];
    skillGaps: ISkillGap[];
    preparationPlan: IPreparationPlan[];
    createdAt: Date;
    updatedAt: Date;
}

const TechnicalQuestionSchema: Schema<ITechnicalQuestion> = new Schema({
    question: { type: String, required: true },
    intention: { type: String, required: true },
    answer: { type: String, required: true }
}, { _id: false });

const BehavioralQuestionSchema: Schema<IBehavioralQuestion> = new Schema({
    question: { type: String, required: true },
    intention: { type: String, required: true },
    answer: { type: String, required: true }
}, { _id: false });

const SkillGapsSchema: Schema<ISkillGap> = new Schema({
    skill: { type: String, required: true },
    severity: { type: String, enum: ["low", "medium", "high"], required: true }
}, { _id: false });

const PreparationPlanSchema: Schema<IPreparationPlan> = new Schema({
    day: { type: Number, required: true },
    focus: { type: String, required: true },
    tasks: [{ type: String, required: true }]
}, { _id: false });

const InterviewReportSchema: Schema<IInterviewReport> = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true,
        default: "AI interview report"
    },
    jobDescription: {
        type: String,
        required: true
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestions: [TechnicalQuestionSchema],
    behaviorQuestions: [BehavioralQuestionSchema],
    skillGaps: [SkillGapsSchema],
    preparationPlan: [PreparationPlanSchema]
}, { timestamps: true 
})

InterviewReportSchema.index({
  user: 1,
  createdAt: -1,
});

const InterviewReport = mongoose.models.InterviewReport || mongoose.model<IInterviewReport>("InterviewReport", InterviewReportSchema);

export default InterviewReport;
