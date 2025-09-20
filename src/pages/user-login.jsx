
import { useFormik } from "formik"
import axios from "axios"
import { Link,useNavigate } from "react-router-dom"
import {Button,TextField} from '@mui/material'

export function UserLogin(){

    const navigate = useNavigate();
    const formik = useFormik({
        initialValues:{
            user_id:'',
            password:''
        },
        onSubmit: (user)=>{
            axios.get('http://localhost:3000/users')
            .then(response=>{
                var result= response.data.find(item=>item.user_id===user.user_id);
                if(result){
                    if(user.password===result.password){
                        navigate('/user-dashboard');
                    }else{
                        alert('Invalid Password');
                    }
                }else{
                    alert('Invalid User Id')
                }
            })
        }
    });

    return(
        <div className="bg-light p-4 rounded rounded-2" style={{width:"300px",boxShadow:"2px 3px 12px lightblue"}}>
            <h2>User Login</h2>
            <form onSubmit={formik.handleSubmit}>
                <div className="my-2">
                   <TextField onChange={formik.handleChange} name="user_id" variant="outlined" label='User Id' fullWidth/>
                </div>
                <div className="my-2">
                    <TextField onChange={formik.handleChange} name='password' type="password" variant="outlined" label="Password" fullWidth/>
                </div>
                <Button type="submit" variant="contained" color="primary" fullWidth>Login</Button>
            </form>
            <Link to="/user-register" className="btn btn-link">New User Register</Link>
        </div>
    )
}