import React,{useState,useEffect, use} from "react";
function AdminHome() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/registers");
        const data = await response.json();
        console.log(data);
        setData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } };
    fetchData();
  }, []);
const handleDelete = async (id) => {
  try {
    const response = await fetch(`http://localhost:3000/api/register/${id}`, {
      method: "DELETE",
    });
    const result = await response.json();
    alert(result.message);
    console.log(result);
    setData(data.filter(item => item.id !== id));
  }
  catch (error) {
    console.error("Error deleting data:", error);
  }
};




  return (
    <div>
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Issue Type</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {data && data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.role}</td>
              <td>{item.issue_type}</td>
              <td>
                <button>Update</button>
              </td>
              <td>
                <button onClick={()=>handleDelete(item.id)} >Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>  
    </div>
  );
}
export default AdminHome;