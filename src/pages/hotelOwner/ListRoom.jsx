import React, { useState } from 'react'
import { roomsDummyData } from '../../assets/assets'
import Title from '../../components/Title'

const ListRoom = () => {
  const [rooms, setRooms] = useState(roomsDummyData)

  return (
    <div>
      <Title
        align='left'
        font='outfit'
        title='Room Listings'
        subTitle='View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users.'
      />

      <p className='text-gray-500 mt-8 font-medium'>All Rooms</p>

      {/* Table Container */}
      <div className='w-full max-w-3xl border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3'>
        <table className='w-full text-left border-collapse'>
          <thead className='bg-gray-50 sticky top-0'>
            <tr>
              <th className='py-3 px-4 text-gray-800 font-medium'>Name</th>
              <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Facility</th>
              <th className='py-3 px-4 text-gray-800 font-medium'>Price / night</th>
              <th className='py-3 px-4 text-gray-800 font-medium text-center'>Actions</th>
            </tr>
          </thead>

          <tbody className='text-sm bg-white'>
            {rooms.map((item, index) => (
              <tr key={index} className='hover:bg-gray-50 transition'>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                  {item.roomType}
                </td>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                  {item.amenities.join(', ')}
                </td>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                  ${item.pricePerNight}
                </td>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>
                  <button
                    className='text-blue-600 hover:underline mr-2'
                    onClick={() => alert(`Editing ${item.roomType}`)}
                  >
                    Edit
                  </button>
                  <button
                    className='text-red-600 hover:underline'
                    onClick={() => {
                      if (window.confirm(`Delete ${item.roomType}?`)) {
                        setRooms(rooms.filter((_, i) => i !== index))
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListRoom
