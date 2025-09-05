import { HomeContext } from "../Contexts";

function HomeContextProvider(props: { children: React.ReactElement }) {
  return (
    <HomeContext.Provider value={{}}>{props.children}</HomeContext.Provider>
  );
}

export default HomeContextProvider;
