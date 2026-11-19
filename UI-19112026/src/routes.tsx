import { createRootRoute,createRoute,createRouter,Outlet } from '@tanstack/react-router'
import { AppLayout } from './components/layout/app-layout'
import { AuthLayout } from './components/layout/auth-layout'
import Home from './pages/home'
import Contact from './pages/contact'
import Login from './pages/login'
import Register from './pages/register'
import Otp from './pages/otp'
const root=createRootRoute({component:()=> <><AppRoutes/></>,notFoundComponent:()=> <div className="container-site py-24"><h1 className="subtitle">Page not found</h1><p className="desc">This URL does not exist.</p></div>})
// Pathless layout groups share a shell without adding a URL segment.
function AppRoutes(){return <Outlet/>}
const publicLayout=createRoute({getParentRoute:()=>root,id:'public',component:AppLayout})
const authLayout=createRoute({getParentRoute:()=>root,id:'auth',component:AuthLayout})
const home=createRoute({getParentRoute:()=>publicLayout,path:'/',component:Home})
const contact=createRoute({getParentRoute:()=>publicLayout,path:'/contact',component:Contact})
const login=createRoute({getParentRoute:()=>authLayout,path:'/login',component:Login})
const register=createRoute({getParentRoute:()=>authLayout,path:'/register',component:Register})
const otp=createRoute({getParentRoute:()=>authLayout,path:'/otp',component:Otp})
const tree=root.addChildren([publicLayout.addChildren([home,contact]),authLayout.addChildren([login,register,otp])])
export const router=createRouter({routeTree:tree,defaultPreload:'intent',scrollRestoration:true})
declare module '@tanstack/react-router'{interface Register{router:typeof router}}
