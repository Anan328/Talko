import { Box } from '@mui/material'
import React from 'react'
import SearchIcon from '@mui/icons-material/Search';
import { InputBase, styled } from '@mui/material';

const Component = styled(Box)`
    background: #fff;
    height: 45px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid #f2f2f2;
    margin: 8px;
`
const Wrapper = styled(Box)`
    position: relative;
    margin: 0 13px;
    backgroud-color: #f0f2f5;
    width: 100%;
    border-radius: 10px;
`
const Icon = styled(Box)`
    position: absolute;
    height: 100%;
    padding: 6px 10px;
    color: #919191;
`
const InputField = styled(InputBase)`
    width: 100%;
    padding: 16px;
    padding-left: 65px;
    height: 15px;
    font-size: 14px;
`
function Search({setSearchText}) {
  return (
    <Component>
        <Wrapper>
        <Icon><SearchIcon fontSize='small'/></Icon>
        <InputField placeholder='Search or start a new chat'  onChange={(e)=>setSearchText(e.target.value)}/>
        </Wrapper>
    </Component>
    
  )
}

export default Search