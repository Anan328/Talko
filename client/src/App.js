import Messenger from './components/Messenger';
import { GoogleOAuthProvider } from '@react-oauth/google';

function App() {
  const clientId = '486719024657-cq5d0ea3g9f1u6q6ltgg0r35tvel6plo.apps.googleusercontent.com'; 
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <Messenger/>
    </GoogleOAuthProvider>
  );
}

export default App;
