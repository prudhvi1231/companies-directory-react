// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'
// // import { CompaniesProvider,useCompaniesContext  } from './context/CompaniesContext'
// // import CompanyTable from "./components/CompanyTable";
// // import CompanyCard from "./components/CompanyCard";
// // import CompanyFilters from "./components/CompanyFilters"; // make sure you created this component

// // // function ContextTest() {
// // //   const [count, setCount] = useState(0)
// // // const { companies, loading, error } = useCompaniesContext();
// // //   if (loading) return <div className="center">Loading (context)...</div>;
// // //   if (error) return <div className="center" style={{color:'red'}}>Error: {error}</div>;
// // //   return (
// // //    <div className="container">
// // //       <div className="header">
// // //         <h1>Context Test</h1>
// // //         <p className="small">Companies fetched: {companies.length}</p>
// // //       </div>
// // //       <ul>
// // //         {companies.map(c => <li key={c.id}>{c.name} — {c.location}</li>)}
// // //       </ul>
// // //     </div>
// // //   )
// // // }
// // // function TableTest() {
// // //   const { companies, loading } = useCompaniesContext();
// // //   if (loading) return <div className="center">Loading...</div>;
// // //   return (
// // //     <div className="container">
// // //       <h2>Table Test</h2>
// // //       <CompanyTable companies={companies} />
// // //     </div>
// // //   );
// // // }

// // function FilterTest() {
// //   const { companies } = useCompaniesContext();

// //   const locations = [...new Set(companies.map(c => c.location))];
// //   const industries = [...new Set(companies.map(c => c.industry))];

// //   const [q, setQ] = React.useState("");
// //   const [loc, setLoc] = React.useState("");
// //   const [ind, setInd] = React.useState("");

// //   return (
// //     <div className="container">
// //       <h2>Filters Test</h2>

// //       <CompanyFilters
// //         query={q} setQuery={setQ}
// //         location={loc} setLocation={setLoc}
// //         industry={ind} setIndustry={setInd}
// //         locations={locations}
// //         industries={industries}
// //       />

// //       <div style={{ marginTop: 10 }}>
// //         Query: {q} / Location: {loc} / Industry: {ind}
// //       </div>
// //     </div>
// //   );
// // }

// // export default function App() {
// //   return (
// //     <CompaniesProvider>
// //       <FilterTest />
// //     </CompaniesProvider>
// //   );
// // }


// import React from "react";
// import { CompaniesProvider, useCompaniesContext } from "./context/CompaniesContext";
// import CompanyFilters from "./components/CompanyFilters";
// import Home from "./routes/Home";  // <-- MUST be imported
// import { CompaniesProvider } from "./context/CompaniesContext";
// /* Testing FilterTest before Home */
// function FilterTest() {
//   const { companies } = useCompaniesContext();
//   const locations = [...new Set(companies.map(c => c.location))];
//   const industries = [...new Set(companies.map(c => c.industry))];

//   const [q, setQ] = React.useState("");
//   const [loc, setLoc] = React.useState("");
//   const [ind, setInd] = React.useState("");

//   return (
//     <CompaniesProvider>
//       <div className="container">
//         <div className="header">
//           <h1>Companies Directory</h1>
//           <p className="small">Search, filter, sort and explore</p>
//         </div>

//         <Home />
//       </div>
//     </CompaniesProvider>
//   );
// }

// export default function App() {
//   return (
//     <CompaniesProvider>
//       {/* Use FilterTest temporary */}
//       <FilterTest />

//       {/* After testing, replace above line with <Home /> */}
//       {/* <Home /> */}
//     </CompaniesProvider>
//   );
// }
import React from "react";
import Home from "./routes/Home";
import { CompaniesProvider } from "./context/CompaniesContext";

export default function App() {
  return (
    <CompaniesProvider>
      <div className="container">
        <div className="header">
          <h1>Companies Directory</h1>
          <p className="small">Search, filter, sort and explore</p>
        </div>

        <Home />
      </div>
    </CompaniesProvider>
  );
}
