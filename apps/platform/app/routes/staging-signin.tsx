import {
  Form,
  Link,
  data,
  redirectDocument,
  useLoaderData,
  type LoaderFunctionArgs,
  type ActionFunctionArgs,
} from 'react-router';
import { platformEnv } from '../../../../packages/database/context';
import {
  confirmStagingIdentity,
  verifyStagingIdentity,
  verifySandboxTester,
} from '../../../../packages/auth/staging-access';
import { authDestination } from '../../../../packages/onboarding/entry';
import { apiError } from '../../worker/api';
import { sandboxPage, assertSandboxDatabase } from '../../../../packages/auth/sandbox-boundary';
import { sandboxRoleSelection } from '../../../../packages/auth/sandbox';
import { useNavigation } from 'react-router';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex',
};
export const meta = () => [
  { title: 'Choose your workspace | ProInspect' },
  { name: 'robots', content: 'noindex,nofollow' },
];
export async function loader({ request, context }: LoaderFunctionArgs) {
  try {
    const env=platformEnv(context);
    if(sandboxPage(request,env)) {
      await assertSandboxDatabase(env);
      await verifySandboxTester(request,env);
      return data({email:null,sandbox:true},{headers:privateHeaders});
    }
    const { email } = await verifyStagingIdentity(request, env);
    return data({ email, sandbox:false }, { headers: privateHeaders });
  } catch (error) {
    throw apiError(error);
  }
}
export async function action({ request, context }: ActionFunctionArgs) {
  try {
    const env=platformEnv(context);
    if(sandboxPage(request,env)) {
      const form=await request.formData();
      const result=await sandboxRoleSelection(request,env,form.get('role'));
      return redirectDocument(result.target,{status:303,headers:{...privateHeaders,'Set-Cookie':result.cookie}});
    }
    const cookie = await confirmStagingIdentity(request, env);
    const target = authDestination(new URL(request.url).searchParams.get('returnTo'));
    return redirectDocument(target, {
      status: 303,
      headers: { ...privateHeaders, 'Set-Cookie': cookie },
    });
  } catch (error) {
    throw apiError(error);
  }
}
const roleOptions=[['landlord','Residential Landlord','Properties, inspections and services'],['agency','Property Management Firm','Managed portfolios and agency operations'],['tenant','Tenant','Tenancy records and maintenance'],['commercial','Commercial Landlord','Commercial property operations'],['strata','Strata Manager','Scheme administration and compliance'],['resident','Building Resident','Building services and requests'],['council','Strata Council','Governance and approvals'],['staff','ProInspect Staff','Internal administration and operations']] as const;
export default function StagingSignIn() {
  const { email, sandbox } = useLoaderData<typeof loader>();
  const pending=useNavigation().state!=='idle';
  if(sandbox) return <main id="main" className="auth-page"><div className="panel stack" style={{maxWidth:760,margin:'2rem auto'}}><Link className="brand" to="/">ProInspect<span>PROPERTY OPERATIONS</span></Link><p className="eyebrow">Development sandbox</p><h1>Access your workspace</h1><p>Choose a synthetic test role. No individual account passwords or email links are needed. Your existing tester access is used only to protect the sandbox.</p><Form method="post" reloadDocument className="form"><fieldset className="signup-choice-fieldset"><legend>Choose your test portal</legend><div className="signup-choice-grid">{roleOptions.map(([id,label,description])=><label className="signup-choice" key={id}><input type="radio" name="role" value={id} defaultChecked={id==='landlord'} required/><span className="signup-choice-copy"><strong>{label}</strong><span>{description}</span></span></label>)}</div></fieldset><button className="primary" disabled={pending}>Continue to selected portal</button></Form><p className="small">Synthetic data only. Do not enter real customer or payment information.</p><Link reloadDocument to="/cdn-cgi/access/logout">End tester access</Link></div></main>;
  return (
    <main id="main" className="auth-page form-width">
      <section className="panel stack">
        <h1>Sign in to ProInspect staging</h1>
        <p>Continue as {email} to open your authorised test workspaces.</p>
        <Form method="post" reloadDocument>
          <button className="primary">Continue to ProInspect</button>
        </Form>
        <Link reloadDocument to="/cdn-cgi/access/logout">
          Use a different test email
        </Link>
      </section>
    </main>
  );
}
