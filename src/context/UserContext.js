import React from "react";
import { createContext } from "react";

const UserContext = createContext()

export default UserContext;

// import React from "react"; Imports the React library to access its features.

// import { createContext } from "react"; Specifically imports the createContext 
// hook, which is the core function used to initialize a new Context object.

// const UserContext = createContext() This line creates the context object named UserContext.
//  At this point, it is an empty container waiting for data.

// export default UserContext; Exports the context so that other components 
// (the Provider and the Consumers) can import and use it.