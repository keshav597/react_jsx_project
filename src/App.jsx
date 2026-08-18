import students from "./data.js";
import Counter from "./Counter.jsx";
function App() {
  return (
    <div>
      <h1>Student Result Table</h1>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Marks</th>
            <th>Attendance</th>
            <th>Final Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            let status;

            if (student.marks > 50 && student.attendance > 60) {
              status = "Pass";
            } else if (
              student.marks > 50 &&
              student.attendance < 60
            ) {
              status = "Attendance Shortage";
            } else {
              status = "Fail";
            }

            return (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>{student.marks}</td>
                <td>{student.attendance}%</td>
                <td>{status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Counter/>
    </div>
  );
}

export default App;