
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, reset, incrementByAmount } from '../redux/countrSlice'
const Counter = () => {
    const [amount, setAmount] = useState(0)
    const { count } = useSelector(state => state.counterReducer)
    const dispatch = useDispatch()
    const handleIncrementAmount = () => {
        if (amount) {
            dispatch(incrementByAmount((amount)))
        } else {
            alert("Please enter a valid number")
        }
    }
    return (
        <div className='text-center border rounded  p-5'>
            <h1 style={{ fontSize: '100px' }}>{count}</h1>
            <div style={{ width: '500px' }} className='d-flex justify-content-between m-auto mb-4'>
                <button onClick={() => dispatch(decrement())} className='btn btn-warning'>Decrement</button>
                <button onClick={() => dispatch(reset())} className='btn btn-danger'>Reset</button>
                <button onClick={() => dispatch(increment())} className='btn btn-success'>Increment</button>
            </div>
            <div className='d-flex justify-content-center gap-3'>
                <input onChange={e => setAmount(e.target.value)} type="text" className='p-4 w-75 form-control' placeholder='"enter amount to be incremented' />
                <button className='btn btn-primary ms-3'>Increment by Amount</button>
            </div>
        </div>
    )
}

export default Counter