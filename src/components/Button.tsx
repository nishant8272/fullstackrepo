 "use client";
import axios from "axios";
function Button({ text }: { text: string }  ) {
    const handleclick =async () => {
        const res =  await  axios.post("/api/backend",{message:text})
        alert(res.data.message);
        return 
      };

  return (
    <button onClick={handleclick} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-300">
        {text}  
    </button>
  )
}

export default Button
