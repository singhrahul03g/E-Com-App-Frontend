import {createContext} from 'react'
import Layout from '../Layout/layout';

export const Context = createContext();

const AppContext = ({children}) => {
    return (
        <Context.Provider>
           <Layout/>
        </Context.Provider>
    )
}

export default AppContext;
