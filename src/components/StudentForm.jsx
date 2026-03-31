export default function StudentForm() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>
        <u>Assignment 6</u>
      </h1>

      <h1 style={{ textAlign: "center", color: "blueviolet" }}>
        <u>STUDENT REGISTRATION FORM</u>
      </h1>

      <form style={{ backgroundColor: "blueviolet", padding: "10px" }}>
        <table>
          <tbody>
            <tr>
              <td>FIRST NAME</td>
              <td>
                <input type="text" /> (max 30 characters a-z and A-Z)
              </td>
            </tr>

            <tr>
              <td>LAST NAME</td>
              <td>
                <input type="text" /> (max 30 characters a-z and A-Z)
              </td>
            </tr>

            <tr>
              <td>EMAIL ID</td>
              <td>
                <input type="email" />
              </td>
            </tr>

            <tr>
              <td>MOBILE NUMBER</td>
              <td>
                <input type="text" /> (10 digit number)
              </td>
            </tr>

            <tr>
              <td>GENDER</td>
              <td>
                <input type="radio" name="gender" /> Male
                <input type="radio" name="gender" /> Female
              </td>
            </tr>

            <tr>
              <td>ADDRESS</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td>CITY</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td>STATE</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td>COUNTRY</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr>
              <td>HOBBIES</td>
              <td>
                <input type="checkbox" /> Drawing
                <input type="checkbox" /> Singing
                <input type="checkbox" /> Dancing
                <input type="checkbox" /> Sketching
                <br />
                <input type="checkbox" /> Others
                <input type="text" />
              </td>
            </tr>
          </tbody>
        </table>

        <br />

        <p>Courses Applied for:</p>
        BCA <input type="radio" name="courses" />
        B.Com <input type="radio" name="courses" />
        B.Sc <input type="radio" name="courses" />
        B.A <input type="radio" name="courses" />

        <p style={{ textAlign: "center" }}>
          <input type="submit" value="Submit" />
          <input type="reset" value="Reset" />
        </p>
      </form>
    </>
  );
}