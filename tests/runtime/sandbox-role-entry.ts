import {sandboxRoleSelection} from '../../packages/auth/sandbox';
import {sandboxRuntimeEnv} from '../../packages/auth/sandbox-boundary';
import {principal,signOut} from '../../packages/auth/server';
import {workspaces} from '../../packages/authorization/server';
import {AppError,type Env} from '../../packages/database/types';
export default {
 async fetch(request:Request,raw:Env) {
  try {
   const env=sandboxRuntimeEnv(raw);
   const path=new URL(request.url).pathname;
   if(path==='/session'){
    const user=await principal(request,env);
    return Response.json(user?{user,workspaces:await workspaces(env,user)}:null);
   }
   if(path==='/logout')return new Response(null,{headers:{'Set-Cookie':await signOut(request,env)}});
   const form=await request.formData();
   const result=await sandboxRoleSelection(request,env,form.get('role'));
   return Response.json({target:result.target},{headers:{'Set-Cookie':result.cookie}});
  } catch(e){if(e instanceof AppError)return Response.json({code:e.code},{status:e.status});throw e;}
 }
};
