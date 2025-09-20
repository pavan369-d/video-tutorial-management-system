
import {Link} from 'react-router-dom'

export function VideoTutorialHome(){
    return(
        <div className='container-fluid text-center'>
            <div style={{paddingTop:'70px'}}>
                <Link to='/admin-login' className='btn btn-warning fw-medium'> Admin Login</Link>
                <Link to='/user-login' className='btn btn-light mx-4 fw-medium'> User Login</Link>
            </div>
        </div>
    )
}