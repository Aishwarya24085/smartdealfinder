import '../Components/Header.css'
import '../Components/SearchBar.css'
import '../Components/BestDeal.css'
import '../Components/VendorDeal.css'
import '../Components/DealList.css'
import Header from '../Components/Header.jsx'
import SearchBar from '../Components/SearchBar.jsx'
import Main from '../Components/Main.jsx'

import { useState } from 'react'

export default function Comparision()
{
    const [Clicked, setClicked] = useState(false)

    function HandleSubmit(event){
        setClicked((Clicked) => (!Clicked))
    }

    return(
        <>
            <Header/>
            <SearchBar HandleSubmit={HandleSubmit}/>
            {Clicked && <Main/>}
        </>
    )
}