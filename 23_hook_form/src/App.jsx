import { useState } from 'react'
import { useForm } from "react-hook-form"
import './App.css'

function App() {

  const {register, handleSubmit, watch, formState: { errors, isSubmitting },} = useForm();

  async function onsubmit(data) {
    // API Simulate
    await new Promise((resolve) => setTimeout(resolve,5000));
    console.log("submitting the form", data)
  }

  return (
    <form action="" onSubmit={handleSubmit(onsubmit)}>
      <div>
        <label htmlFor="">First Name : </label>
        <input className = {errors.firstName ? 'input-error' : ""} 
               type="text" 
               {...register('firstName', { required: true, 
                 maxLength: {value:7, message:'Enter less than 7 character'},
                 minLength:{value:3, message:'Enter atleast 3 chars'} })}/>
        {errors.firstName && <p className='error-msg'> {errors.firstName.message} </p>}
      </div>

      <br />

      <div>
        <label htmlFor="">Middle Name : </label>
        <input type="text" {...register('middleName')}/>
      </div>

      <br />

      <div>
        <label htmlFor="">Last Name : </label>
        <input className = {errors.lastName ? 'input-error' : ""}
               type="text" 
               {...register('lastName', {
                pattern:{
                  value : /^[A-Za-z]+$/i,
                  message:"Last name is not as per required rules"
                }
               })}/>
        {errors.lastName && <p className='error-msg'> {errors.lastName.message} </p>}
      </div>
      <br />
      <input type="submit" disabled={isSubmitting} value={isSubmitting ? "Submitting" : "Submitted"}/>
    </form>
  )
}

export default App


/*
  1. Installed react hook form using command npm 'install react-hook-form' in react project.
  2. Imported import { useForm } from "react-hook-form"
  
  Creation and submission of form : 
  3. Used hook form hook = const {register, handleSubmit, watch, formState: { errors },} = useForm();
  4. created a form
  5. To handle it to server for submission passed '{...register('firstName')}' in input tag of every field
  6. created a submit button
  7. Used `onSubmit={handleSubmit(onsubmit)}` to handle form data on submission.

  Validation of form : 
  8. { required: true, maxLength: 20, minLength:3 } = it defines min and max length of the input and w/ot required form doen't get
  9. maxLength: {value:7, message:'Enter less than 7 character'},  // this will only allows less than 7 letters
     minLength:{value:3, message:'Enter atleast 3 chars'} })}/>    // this will only allows more than 3 letters
     {errors.firstName && <p>{errors.firstName.message}</p>}       // This will print error message only if limit extendeds
  10. className = {errors.firstName ? 'input-error' : ""} and <p className='error-msg'> to style the element according to condition
  11. used regex to avoid unwanted character submission
  12. To avoid resubmission of the form we will use API (it will only show our data is going somewhere in backend) : await new Promise((resolve) => setTimeout(resolve,5000)); , but it submits multiple times
  13. To avoid multiple submission, add isSubmitting in formState which in top where we appled useForm(); and added disabled in submit if isSubmitting is in process it will hide the submit button and value when in process it will show submissting and when submitted it will show submitted
*/