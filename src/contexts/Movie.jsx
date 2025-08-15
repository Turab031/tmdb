import { createContext, useContext, useEffect, useState } from "react";

const Movie = createContext()
export const useMovie = ()=>useContext(Movie)
export const MovieProvider = ({children})=>{
    const [fvrt,setFvrt] = useState([])
    useEffect(()=>{
        const stored = localStorage.getItem("fvrt")
        if(stored) setFvrt(JSON.parse(stored))
    },[])
    useEffect(()=>{
        localStorage.setItem('fvrt',JSON.stringify(fvrt))
    },[fvrt])
    const add=(movie)=>{
        setFvrt(prev=>[...prev,movie])
    }
    const remove=(id)=>{
        setFvrt(prev=>[...prev.filter(movie=>movie.id!==id)])
    }
    const isfvrt=(id)=>{
        return fvrt.some(movie=>movie.id===id)
    }

    const value={
        fvrt,add,remove,isfvrt
    }
    return <Movie.Provider value={value}>
        {children}
    </Movie.Provider>
}