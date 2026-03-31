 export default function RegisterForm() {
  return (
    <>
      <h1><u>Assignment 5</u></h1>
      <h2>Register</h2>

      <form>
        First Name: <input type="text" /> <br />
        Last Name: <input type="text" /> <br />

        Male <input type="radio" name="gender" value="male" />
        Female <input type="radio" name="gender" value="female" />
        Other <input type="radio" name="gender" value="other" />
        <br />

        Email: <input type="email" /> <br />
        Password: <input type="password" /> <br />

        Birthday: <br />

        <select>
          <option>Day</option>
          {[...Array(31)].map((_, i) => (
            <option key={i}>{i + 1}</option>
          ))}
        </select>

        <select>
          <option>Month</option>
          <option>January</option>
          <option>February</option>
          <option>March</option>
          <option>April</option>
          <option>May</option>
          <option>June</option>
          <option>July</option>
          <option>August</option>
          <option>September</option>
          <option>October</option>
          <option>November</option>
          <option>December</option>
        </select>

        <select>
          <option>Year</option>
          {[...Array(22)].map((_, i) => (
            <option key={i}>{2004 + i}</option>
          ))}
        </select>

        <br />

        <input type="checkbox" /> I agree to the terms
        <br />

        <button type="submit">Submit</button>
      </form>
    </>
  );
}
   