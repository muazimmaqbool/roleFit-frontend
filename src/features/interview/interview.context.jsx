import {createContext,useState}from "react";

//used inside useInterview.js
export const InterviewContext=createContext();

// it's basically a context which will give reports data to it's child components
//whole application is wrapped around this AuthProvider, so that we have access to: loading,setLoading,report,setReport,reports,setReports
//used inside App.js
export const InterviewProvider=({children})=>{
     const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [reports, setReports] = useState([])
    return(
        <InterviewContext.Provider value={{loading,setLoading,report,setReport,reports,setReports}}>
            {children}
        </InterviewContext.Provider>
    )
}