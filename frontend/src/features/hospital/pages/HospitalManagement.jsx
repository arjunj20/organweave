import { useEffect } from "react"
import { getHospitals } from "../services/HospitalServices"
import { useDispatch } from "react-redux"
import { useState } from "react"
import { useSelector } from "react-redux"
import { updateHospitalStatus } from "../services/HospitalServices"
import { useNavigate } from "react-router-dom"
const HospitalManagement = ()=>{

    const dispatch = useDispatch()
    const [search, setSearch] = useState("")
    const [searchFilter, setSearchFilter] = useState("all")
    const navigate = useNavigate()



    useEffect(()=>{

        const fetchHospitals = async ()=>{

            try{
                const datas = await getHospitals()
                dispatch({
                    type:"list_hospital",
                    payload: {
                        hospitals: datas
                    }
                })
            }
            catch(error){
                console.log(error)
            }
        }

        fetchHospitals()


    }, [])

    const hospitals = useSelector((state)=>state.hospital.hospitals);
                
    const filtered_hospitals = hospitals.filter((hospital)=>{
        const matchSearch = hospital.official_name.toLowerCase().includes(search.toLowerCase());
        const matchFilter =  searchFilter === "all" || hospital.status.toLowerCase()===searchFilter.toLowerCase()

        return matchFilter && matchSearch
    })

    const handleSearch = (e) => {

        setSearch(e.target.value)

        
    };
    const handleSearchFilter = (e)=>{
        setSearchFilter(e.target.value)
    }


        const handleStatus = async (id) => {

            const hospital = hospitals.find((hospital)=> hospital.id===id);

            let new_status = ""

            if (hospital.status.toLowerCase() === "active"){

                new_status = "INACTIVE"
                

            }else{
                new_status = "ACTIVE"
            }

            await updateHospitalStatus(id, new_status)

            dispatch({
                type: "update_hospital",
                payload:{
                    id:id,
                    status:new_status
                }
            })

        }



return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

        <div className="mx-auto max-w-7xl space-y-6">

            {/* Search and Filter */}
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center">

                <div className="relative flex-1">
                    <svg
                        className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <circle cx="11" cy="11" r="7" strokeWidth="2" />
                        <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
                    </svg>

                    <input
                        type="search"
                        onChange={handleSearch}
                        placeholder="Search by hospital name..."
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-12 pr-4 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                    />
                </div>

                <div className="w-full sm:w-56">
                    <select
                        onChange={handleSearchFilter}
                        className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 outline-none transition-all duration-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                    >
                        <option value="all">All Hospitals</option>
                        <option value="active">Active</option>
                        <option value="deactivated">Deactivated</option>
                    </select>
                </div>

            </div>


            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

                <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">

                    <div>
                        <h2 className="text-lg font-bold tracking-tight text-slate-800">
                            Hospitals
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                            Manage hospital information and access status.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

    <div className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3.5 py-2 text-sm font-semibold text-teal-700">
        <span className="h-2 w-2 rounded-full bg-teal-500"></span>
        {filtered_hospitals.length} Hospitals
    </div>

    <button
        type="button"
        onClick={() => navigate("/admin/hospitals/register/")}
        className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
    >
        <span className="text-lg">+</span>
        Create Hospital
    </button>

</div>

                </div>


                <div className="overflow-x-auto">

                    <table className="w-full min-w-[760px] text-left">

                        <thead>
                            <tr className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">

                                <th className="px-7 py-4">Hospital</th>
                                <th className="px-6 py-4">Hospital Code</th>
                                <th className="px-6 py-4">Registration Id</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-7 py-4 text-right">Actions</th>

                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {filtered_hospitals?.map((hospital) => {

                                return (

                                    <tr
                                        key={hospital.id}
                                        className="group transition-colors duration-200 hover:bg-slate-50/80"
                                    >

                                        <td className="px-7 py-5">
                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white shadow-sm shadow-teal-500/20">
                                                    {hospital.official_name?.charAt(0).toUpperCase()}
                                                </div>

                                                <div>
                                                    <p className="font-semibold text-slate-800 transition-colors group-hover:text-teal-700">
                                                        {hospital.official_name}
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-400">
                                                        Registered Hospital
                                                    </p>
                                                </div>

                                            </div>
                                        </td>

                                        <td className="px-6 py-5">
                                            <span className="rounded-md bg-slate-100 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-600">
                                                {hospital.hospital_code}
                                            </span>
                                        </td>

                                        <td className="px-6 py-5 text-sm text-slate-600">
                                            {hospital.registration_id}
                                        </td>

                                        <td className="px-6 py-5">
                                            <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                                hospital.status.toLowerCase() === "active"
                                                    ? "bg-emerald-50 text-emerald-700"
                                                    : hospital.status.toLowerCase() === "pending"
                                                    ? "bg-amber-50 text-amber-700"
                                                    : "bg-rose-50 text-rose-700"
                                            }`}>
                                                <span className={`h-1.5 w-1.5 rounded-full ${
                                                    hospital.status.toLowerCase() === "active"
                                                        ? "bg-emerald-500"
                                                        : hospital.status.toLowerCase() === "pending"
                                                        ? "bg-amber-500"
                                                        : "bg-rose-500"
                                                }`}></span>
                                                {hospital.status}
                                            </span>
                                        </td>

                                       
                                        <td className="px-7 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2">

                                                <button
                                                onClick={()=>navigate(`/admin/hospitals/${hospital.id}`)}
                                                    type="button"
                                                    className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                                                >
                                                    View
                                                </button>

                                                <button
                                                onClick={() => navigate(`/admin/hospitals/${hospital.id}/edit`)}
                                                    type="button"
                                                    className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all duration-200 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-500/10"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={()=>{handleStatus(hospital.id)}}
                                                    className="rounded-lg bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-100 hover:text-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-500/10"
                                                >
                                                    Deactivate
                                                </button>

                                            </div>
                                        </td>


                                    </tr>

                                )

                            })}

                        </tbody>

                    </table>

                    {filtered_hospitals.length === 0 && (
                        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                                <span className="text-xl">⌕</span>
                            </div>
                            <p className="font-semibold text-slate-700">
                                No hospitals found
                            </p>
                            <p className="mt-1 text-sm text-slate-400">
                                Try changing your search or status filter.
                            </p>
                        </div>
                    )}

                </div>

            </div>

        </div>

    </div>
);

}
export default HospitalManagement