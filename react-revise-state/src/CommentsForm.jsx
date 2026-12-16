import { useState } from 'react';
export default function CommentsForm() {
  let [formData, setFormData] = useState({
    username: '',
    remarks: '',
    rating: 5
  });

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value

    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form fields after submission
    setFormData({
      username: '',
      remarks: '',
      rating: 5
    });
  }

    return (
        <div>
            <h4>Give me a Comment</h4>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username:</label> &nbsp;&nbsp;
                <input type="text" placeholder='username' value={formData.username} onChange={handleInputChange} name="username"/>
                <br></br><br />
                <label htmlFor="remarks">Remarks:</label> &nbsp;&nbsp;
                <textarea placeholder='Add remakrs' value={formData.remarks} onChange={handleInputChange} name="remarks">Remarks</textarea>
                <br></br><br />
                <label htmlFor="rating">Rating:</label> &nbsp;&nbsp;
                <input type="number" placeholder='rating' min={1} max={5} value={formData.rating} onChange={handleInputChange} name="rating"/>
                <br></br><br />
                <button>Add Comment</button>
            </form>
        </div>
    )
}