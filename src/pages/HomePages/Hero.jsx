import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import useAxiossecure from "../../Hooks/useAxiossecure";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

const Hero = () => {
  const axiosSecure=useAxiossecure()
       const {data:notices,refetch}=useQuery({
      queryKey:['notice'],
      queryFn:async()=>{
        const res= await axiosSecure.get('/notice')
        return res.data
      }
     })

//chairmen data
const { data: chairmanData } = useQuery({
  queryKey: ["chairman"],
  queryFn: async () => {
    const res = await axiosSecure.get("/chairmen");
    return res.data;
  },
});
const chairman = chairmanData?.[0];

//principal data
const { data: principalData } = useQuery({
  queryKey: ["principal"],
  queryFn: async () => {
    const res = await axiosSecure.get("/principal");
    return res.data;
  },
});
const principal = principalData?.[0];



  return (
    <section className="relative bg-[#050b1e] text-white overflow-hidden">
      
      {/* Glow effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/30 blur-[140px]" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-cyan-400/20 blur-[140px]" />
      <img src="" alt="" srcset="" />
      <div className="relative max-w-7xl mx-auto px-6 py-20 grid gap-8 lg:grid-cols-12">
        
        {/* LEFT: Authority Cards */}
      <div className="lg:col-span-3 space-y-6">
  {chairman && (
  <motion.div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
    <img
      src={
        chairman?.image
          ? `${import.meta.env.VITE_API_URL}${chairman.image}`
          : "https://i.ibb.co/ZVxZp5k/user.png"
      }
      alt={chairman?.name || "Chairman"}
      className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
    />
    <h3 className="font-semibold">{chairman?.name}</h3>
    <p className="text-sm text-cyan-400">{chairman?.designation}</p>
  </motion.div>
)}



  {principal && (
  <motion.div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
    <img
      src={
        principal?.image
          ? `${import.meta.env.VITE_API_URL}${principal.image}`
          : "https://i.ibb.co/ZVxZp5k/user.png"
      }
      alt={principal?.name || "Principal"}
      className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
    />
    <h3 className="font-semibold">{principal?.name}</h3>
    <p className="text-sm text-cyan-400">{principal?.designation}</p>
  </motion.div>
)}



</div>


        {/* CENTER: Hero Slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-white/10 backdrop-blur-xl bg-white/5"
        >
          <div className="h-[360px] flex items-center justify-center text-center px-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Excellence in Islamic & Modern Education
              </h1>
              <p className="text-gray-300 max-w-md mx-auto">
                Building a generation with strong moral values and academic excellence.
              </p>
            </div>
          </div>

          {/* Slider controls */}
          <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center">
            <FaChevronLeft />
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center">
            <FaChevronRight />
          </button>

          {/* Footer label */}
          <div className="absolute bottom-0 left-0 w-full bg-black/40 backdrop-blur-md px-6 py-3 text-sm text-cyan-400">
            Achievement & Highlights
          </div>
        </motion.div>

        {/* RIGHT: Notices */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
          >
            <h3 className="px-6 py-4 bg-white/10 font-semibold">
              Latest Notices
            </h3>

            <ul className="divide-y divide-white/10">
              {notices?.slice()
    ?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    ?.slice(0, 5)
    ?.map((notice) => (
               <Link to={'/notice'}>
                <li
                  key={notice._id}
                  className="px-6 py-4 text-sm text-gray-300 hover:bg-white/5 cursor-pointer transition"
                >
                  {notice.noticeTitle.slice(0,60)}
                  <p className="text-xs text-gray-500 mt-1">
                  {notice.createdAt}
                  </p>
                </li>
               </Link>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
