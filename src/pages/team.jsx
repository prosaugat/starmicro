// Team.js
import React from 'react'
import BoardOfDirectors from '../pagedetail/BoardOfDirectors'
import DepartmentHeads from '../pagedetail/DepartmentHeads'
import ManagementTeam from '../pagedetail/ManagementTeam'

const Team = () => {
  return (
    <>
    {/* No TeamSlider here */}
    <BoardOfDirectors showSlider={true} /> {/* Pass prop to hide slider */}
    <ManagementTeam showSlider={false}/> {/* Pass prop to hide slider */}
    <DepartmentHeads showSlider={false}/> {/* Pass prop to hide slider */}
    
    </>
  )
}

export default Team