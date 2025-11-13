import React, { Component } from "react";

class ContactUs extends Component {
  constructor(props) {
    super(props);
    this.state = {
      values: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      },
      touched: {
        firstName: false,
        lastName: false,
        email: false,
        phone: false,
      },
    };
  }

  getErrors = () => {
    const { firstName, lastName, email, phone } = this.state.values;

    return {
      firstName:
        firstName.length === 0
          ? ""
          : firstName.trim().length >= 3
          ? ""
          : "FirstName should have atleast 3 chars",

      lastName:
        lastName.length === 1
          ? ""
          : lastName.trim().length >= 1
          ? ""
          : "lastName should have atleast 1 char",

      email:
        email.length === 0
          ?"": email.includes("@gmail.com")
          ? "": "Email should contain @gmail.com",

      phone:
        phone.length === 0
          ? ""
          : /^\d{10}$/.test(phone)
          ? ""
          : "Phn num should have 10 number",
    };
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;
    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }
    this.setState({
      values: { ...this.state.values, [name]: updatedValue },
    });
  };

  handleBlur = (e) => {
    const { name } = e.target;
    this.setState({
      touched: { ...this.state.touched, [name]: true },
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    this.setState(
      {
        touched: { firstName: true, lastName: true, email: true, phone: true },
      },
      () => {
        const errors = this.getErrors();
        const isValid = Object.values(errors).every((msg) => msg === "");
        if (!isValid) return;

        
//         alert(`
// Submitted!
// First: ${this.state.values.firstName}
// Last: ${this.state.values.lastName}
// Email: ${this.state.values.email}
// Phone: ${this.state.values.phone}
// `);

        this.setState({
          values: { firstName: "", lastName: "", email: "", phone: "" },
          touched: { firstName: false, lastName: false, email: false, phone: false },
        });
      }
    );
  };

  renderTick = (field, errors) => {
    const { touched, values } = this.state;
    return (
      touched[field] &&
      errors[field] === "" &&
      values[field] !== "" && <span style={styles.tick}>✓</span>
    );
  };

  render() {
    const { values, touched } = this.state;
    const errors = this.getErrors();

    return (
      <div style={styles.wrap}>
        <form onSubmit={this.handleSubmit} style={styles.card}>
          <h2 style={styles.title}>ContactUs</h2>

          <div style={styles.row}>
            <input
              name="firstName"
              placeholder="Enter your firstName"
              style={{
                ...styles.input,
                ...(touched.firstName && errors.firstName ? styles.inputErr : {}),
              }}
              value={values.firstName}
              onChange={this.handleChange}
              onBlur={this.handleBlur}
            />
            {this.renderTick("firstName", errors)}
          </div>
          {touched.firstName && errors.firstName && (
            <div style={styles.err}>{errors.firstName}</div>
          )}

          <div style={styles.row}>
            <input
              name="lastName"
              placeholder="Enter your lastName"
              style={{
                ...styles.input,
                ...(touched.lastName && errors.lastName ? styles.inputErr : {}),
              }}
              value={values.lastName}
              onChange={this.handleChange}
              onBlur={this.handleBlur}
            />
            {this.renderTick("lastName", errors)}
          </div>
          {touched.lastName && errors.lastName && (
            <div style={styles.err}>{errors.lastName}</div>
          )}

          <div style={styles.row}>
            <input
              name="email"
              placeholder="Enter your email"
              style={{
                ...styles.input,
                ...(touched.email && errors.email ? styles.inputErr : {}),
              }}
              value={values.email}
              onChange={this.handleChange}
              onBlur={this.handleBlur}
            />
            {this.renderTick("email", errors)}
          </div>
          {touched.email && errors.email && (
            <div style={styles.err}>{errors.email}</div>
          )}

          <div style={styles.row}>
            <input
              name="phone"
              placeholder="Enter your phone"
              style={{
                ...styles.input,
                ...(touched.phone && errors.phone ? styles.inputErr : {}),
              }}
              value={values.phone}
              onChange={this.handleChange}
              onBlur={this.handleBlur}
            />
            {this.renderTick("phone", errors)}
          </div>
          {touched.phone && errors.phone && (
            <div style={styles.err}>{errors.phone}</div>
          )}

          <button type="submit" style={styles.btn}>
            Submit
          </button>
        </form>
      </div>
    );
  }
}

export default ContactUs;

const styles = {
  wrap: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background: "#f6f7fb",
    padding: "24px",
  },
  card: {
    width: "min(92vw, 420px)",
    background: "#fff",
    borderRadius: "16px",
    padding: "28px 24px",
    boxShadow: "0 1px 2px rgba(0,0,0,.06), 0 12px 24px -10px rgba(0,0,0,.15)",
  },
  title: { textAlign: "center", marginBottom: "18px" },
  row: { position: "relative", marginBottom: "6px" },
  input: {
    width: "90%",
    padding: "12px 38px 12px 12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
  },
  inputErr: { borderColor: "#ef4444", background: "#fff7f7" },
  tick: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    fontWeight: "bold",
    color: "#10b981",
  },
  err: { color: "#ef4444", fontSize: "12px", marginBottom: "10px", paddingLeft: "4px" },
  btn: {
    display: "block",
    width: "110px",
    margin: "16px auto 0",
    padding: "10px",
    background: "#2563eb",
    color: "white",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
  },
};



