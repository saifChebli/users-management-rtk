import React , { useEffect } from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { fetchUsersList } from './usersSlice'
const UsersPage = () => {

    const { loading , usersList } = useSelector(state => state.users)
    const dispatch = useDispatch()
    console.log(loading)
    console.log(usersList)

    useEffect(() => {
        dispatch(fetchUsersList())
    },[])

  return (
    <div className='p-8 max-w-xl mx-auto'>
        <h1 className='text-3xl font-bold mb-6'>Users Dashboard</h1>
        {loading && <p>Loading users...</p>}

        {
            usersList.map(user => (
                <div className='shadow-md my-2 p-3'>
                    <h3 className='font-bold'>{user.name}</h3>
                    <p>{user.email}</p>
                    <button className='bg-red-500 rounded py-2 px-3 text-white cursor-pointer mt-2'>Delete</button>
                </div>
            ))
        }
    </div>
  )
}

export default UsersPage