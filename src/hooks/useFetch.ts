import React,{useState} from 'react'
import { Person } from '../types/person'

const initialStateForm: Person = {
  name : '',
  lastName: '',
  age: ''
}

 const useFetch =  () => {

      const [form, setForm] = useState<Person>(initialStateForm);
      const [success, setSuccess] = useState("");
      const [errors, setErrors] = useState<Partial<Person>>({});

      const sendData = async() => {

        try {
            const response = await fetch("https://reqres.in/api/users", {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify(form)
            })
            if(!response.ok) throw new Error('Error post data');

            const data = await response.json();
            setSuccess("Data sent successfully");
            setForm(initialStateForm);
            setErrors({});
        } catch (error) {
            setSuccess("Failed send data");
        }
      };

        const valid = () : boolean =>{
            const newErrors: Partial<Person> = {};
        
            if(form.name.length === 0 ){
                newErrors.name = "Name is required";
            }
        
            if(form.lastName.length === 0){
                newErrors.lastName = "LastName is required";
            }
        
            if(form.age.length === 0 ){
                newErrors.age = "Age is required";
            }
        
            setErrors(newErrors);
        
            return Object.keys(newErrors).length === 0;
        };

  return {
   success,
   setSuccess,
   sendData,
   errors,
   setErrors,
   form,
   setForm,
   valid
  }
}

export default useFetch;