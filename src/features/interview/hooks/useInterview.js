import {useContext,useEffect} from "react"

import { generativeInterviewReport,getInterviewReportById,getAllInterviewReports,generateResumePDF } from "../services/interview.api"

import { InterviewContext } from "../interview.context"
import { useParams } from "react-router";

export const useInterview=()=>{
    const context=useContext(InterviewContext);
    const { interviewId } = useParams();
    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context;

    const generateReport=async({resumeFile,jobDescription,selfDescription})=>{
        setLoading(true);
        let response=null;
        try{
            response=await generativeInterviewReport({resumeFile,jobDescription,selfDescription});
            // console.log("report generated:",response.interviewReport)
            setReport(response.interviewReport)
        }catch (error) {
            console.log("error while generated report:",error)
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }

    const getReportById=async(interviewId)=>{
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            // console.log("report fetched by id:",response.interviewReport)
            setReport(response.interviewReport)
        } catch (error) {
            console.log("error while fetching report by id",error)
        } finally {
            setLoading(false)
        }
        return response.interviewReport
    }

    const getReports = async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            // console.log("all reports of a user:",response.interviewReports)
            setReports(response.interviewReports)
        } catch (error) {
            console.log("error while fetching all reports of a user",error)
        } finally {
            setLoading(false)
        }

        return response.interviewReports
    }

   const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateResumePDF({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

     useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId ])

    return { loading, report, reports, generateReport, getReportById, getReports,getResumePdf}
}