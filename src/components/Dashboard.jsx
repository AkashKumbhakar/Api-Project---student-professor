import { jwtDecode } from 'jwt-decode';
import React, { useEffect } from 'react'
import { Button, Container, Row, Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchStream, logOut } from './redux/slice/crudSlice';

const Dashboard = () => {
   const { streams, isLoading, error } = useSelector((state) => state.posts);
    const navigate = useNavigate();
    const token = sessionStorage.getItem('tokenValue')
    const refresh_token = sessionStorage.getItem('refresh_token')
    const userData = jwtDecode(token);
    const dispatch = useDispatch();
    //console.log("User Data",userData);
    let isProf = false;
    if (userData.role == "professor")
       isProf = true;
    //console.log(isProf);
    useEffect(() => {
        if (token) dispatch(fetchStream());
      }, [token]);
    let handleLogOut = ()=>{
        sessionStorage.clear("tokenValue");
        dispatch(logOut(refresh_token))
        navigate('/')
    }
     let editHandler=(id)=>{
      navigate(`/editStream/${id}`)
     }
     let updateHandler=(id)=>{
      navigate(`/updateStream/${id}`)
     }
  return (
    <Container>
      <Row><h2>Profile Details</h2>
        <Table>
          <tbody>
            <tr>
              <td>User Name</td>
              <td>{userData.username}</td>
            </tr>
            <tr>
              <td>Role</td>
              <td>{userData.role}</td>
            </tr>
          </tbody>
        </Table>
      </Row>
<Row>
  
          <h4>Streams</h4>
            {isLoading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="text-danger">{error}</p>
            ) : (
              <Table striped bordered hover>
                <tbody>
                  {streams.map((stream) => (
                    <tr key={stream.id}>
                      <td>{stream.id}</td>
                      <td>{stream.name}</td>
                      <td>
                        {stream.description}   
                      </td>
                      <td>
                        <img src={stream.image} alt={stream.name} width={50} />
                      </td>
                      {isProf?<td><Button className='m-4' variant='warning' onClick={()=>updateHandler(stream.id)}>Update Description</Button></td>:<></>}
                      {isProf?<td><Button className='m-4' variant='info' onClick={()=>editHandler(stream.id)}>Edit</Button></td>:<></>}
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
</Row>
            {isProf?(<div><Button variant='success'onClick={()=>{navigate('/addStream')}}> + Add New Stream</Button></div>):<></>}
        <Button className='m-4' variant="danger" onClick={handleLogOut} >Log Out</Button>
    </Container>
  )
}

export default Dashboard