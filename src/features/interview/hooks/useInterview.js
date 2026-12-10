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

   const getResumePdf = async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateResumePDF({ interviewId })
            // A Blob (Binary Large Object) represents raw file-like data.
            // For example, PDFs, images, audio, and other binary files can be represented using Blob.
            // - [response]: Contains the PDF data. and  - type: Specifies the MIME type of the file.
            //URL.createObjectURL(): It creates a temporary URL pointing to the Blob stored in browser memory. eg: blob:http://localhost:5173/abc-123-xyz
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))

            //creating dynamically html anchor 'a' element, decause we can use an anchor element to trigger a file download programmatically.

            const link = document.createElement("a")
            link.href = url
            // download attribute tells the browser to download the file instead of navigating to it.
            link.setAttribute("download", `resume_${interviewId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
        // console.log("response pdf:",response)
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