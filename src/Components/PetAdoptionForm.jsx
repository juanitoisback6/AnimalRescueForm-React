import React, { useState } from "react";

export default function PetAdoptionForm() {

const [formData, setFormData] = useState({
  name: "",
  email: "",
  phoneNumber: "",
  petPreference: "",
  additionalInfo: ""
});
 
  function handleSubmit(e) {
    e.preventDefault();  

  
    console.log("Form submitted:", formData);
 
setFormData({
  name: "",
  email: "",
  phoneNumber: "",
  petPreference: "",
  additionalInfo: ""
})
    
  }

  function handleInputChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <h2>Pet Adoption Form 🐾</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your Name:</label>
        <input
          onChange={handleInputChange}
          type="text" id="name" name="name" value={formData.name}></input>
     

        <label htmlFor="email">Your Email:</label>
       <input
         onChange={handleInputChange}
         type="email" id="email" value={formData.email} name="email"></input>
      

        <label htmlFor="phoneNumber">Phone Number:</label>
       <input 
         id="phoneNumber"
         onChange={handleInputChange}
         type="tel" 
         value={formData.phoneNumber} name="phoneNumber"></input>
 

        <label>Preferred Pet:</label>
        <br />
        <input
          type="radio"
          id="dog"
          name="petPreference"
          value="dog"
          checked={formData.petPreference === "dog"}
          onChange={handleInputChange}
        />
        <label htmlFor="dog">Dog</label>
        <br />
        <input
          type="radio"
          id="cat"
          name="petPreference"
          value="cat"
          checked={formData.petPreference === "cat"}
          onChange={handleInputChange}
        />
        <label htmlFor="cat">Cat</label>
        <br />
        <input
          type="radio"
          id="other"
          name="petPreference"
          value="other"
          checked={formData.petPreference === "other"}
          onChange={handleInputChange}
        />
        <label htmlFor="other">Other</label>
        <br />
        <br />

        <label htmlFor="additionalInfo">Additional Information:</label>
 
        <input 
          onChange={handleInputChange}
          type="text" 
          name="additionalInfo"
          value={formData.additionalInfo}/> 
        <br />
        <br />

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}
