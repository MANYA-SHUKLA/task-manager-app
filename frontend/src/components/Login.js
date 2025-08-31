import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css'; // We'll create this CSS file

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      const result = await login(email, password);
      
      if (result && result.success) {
        navigate('/');
      }
    } catch (err) {
      setError('Failed to log in. Please check your credentials.');
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      {/* Background Animation */}
      <div className="login-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="login-card">
        {/* Left side with illustration */}
        <div className="login-illustration">
          <img 
            src="https://ideascale.com/wp-content/uploads/2022/03/Task-Management-Advantages-scaled.jpg" 
            alt="Task Management" 
            className="illustration-img"
          />
          <div className="illustration-overlay">
            <h3>Organize Your Workflow</h3>
            <p>Manage your tasks efficiently with our intuitive task manager</p>
          </div>
        </div>
        
        {/* Right side with form */}
        <div className="login-form-section">
          <div className="login-header">
            <img 
              src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxESEhUQEhMVFRUXEBcVFhYXExsWFxkWFRIWFhUVFRUYHiggGBslGxYTIjElJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGzUlHyYyLS8vKy0vLy0rMjItLi01NS0tLS0tLS0wLSstKy0vLTUtLS0tLS0tLS0tLy0vLTctL//AABEIAKYBMAMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAAAgMEBQYBBwj/xABEEAACAQIBCAcGAwMLBQAAAAABAgADEQQFEhMhMUFSkQYyUWFxcrEUIoGSobIzYtFCgsEHFSNDY3ODwtLh8CREU6Lx/8QAGgEBAAMBAQEAAAAAAAAAAAAAAAECAwQFBv/EAC8RAAICAQQABAQFBQEAAAAAAAABAhEDBBIhMRMiQWEUUXHwBbHB4fEjYoGRoRX/2gAMAwEAAhEDEQA/APrOGormL7q9Rdw7BLNCnCvyieYXqL5F+0S2blCvQpwr8ojQpwr8olkQCvQpwr8ojQpwr8olkQCvQpwr8ojQpwr8olkQCvQpwr8ojQpwr8olkQCvQpwr8ojQpwr8olkQCvQpwr8ojQpwr8olkQCvQpwr8ojQpwr8olkQCvQpwr8omM1Bb9VdvYJmzHqbTLxKsq0K8K8hGhXhXkJOJcghoV4V5CNCvCvIScQCGhXhXkI0K8K8hJxAIaFeFeQjQrwryEnEAhoV4V5CNCvCvIScQCGhXhXkI0K8K8hJxAIaFeFeQjQrwryEnEAhoV4V5CNCvCvIScQCGhXhXkI0K8K8hJxAIaFeFeQkKtFc0+6uw7h2S6Rq9U+B9IBfheovkX7RLZVheovkX7RLZiXEREAREQBERAEREAREQBERAEREASmsN8uleIYBbmHJRW59Cm+EUMQNZ1TxKinYQfA3mFVfONzu2d0rR7jXxEcmIuOw6p5v/sY91bXXz/b9zr+BlXfJs4lGHqX1HsuD3bwe8XHMd8vnrQkpxUo9M4pJxdMRESxAiIgCIiAIiIAiIgCIiAIiIAkavVPgfSSkavVPgfSAX4XqL5F+0S2VYXqL5F+0S2YlxERAEREAREQBERAE0ON6UUqbtSzKhZWsSApGrs968304Srg1q4vEBtgfVrt7xZVGvNPFOjTwjJvcDdp0lU7Ef5R/qlg6QC/Vbbwj/VNfk7DImcVBAzh1iDcLpHBF6Z1WVfH0sygM1VXV1u79lUXcgO2//Nc28LHuqirfBv6VXOUMDqZQR4EXElNL0NxWlwVFuxTTPjSdqf8Alm6nM1ToHoMoxrXX/nZ/9l0i63Fpz6nE8mKUV2zTFPZNSZq3a3f3CQoKQLG17k6u83/jMqpQI3TwUHOxSeU+U8DIns2u/oez4kK3We4brD4n4WF/qVmZPcNhQo16ydvZ4CXaMT6rSQeLDGD7R4+aW/I5IoiZGYOyegTfcZUYhDHUB8dvISLFlBuNn7R1C3eZi5Zx5BqUAP8AtGq52d2Nm2tb63lbYsmkaZGzC02vvJIXbNYwbSYaoyKdBdKXuxfRgbTmZtyQVS9gTfbt1DXMqVYP8T/BT+EzWUGVk6ZCVmPEm9O0hIAiIkgREQBERAEFbg+U+kCXOtlPlPpKydEpHmF6i+RftEtlWF6i+RftEtmZYREQBERAEREARI1KirrYgeJA9ZjPlOgNWlT4MD6SUm+gZc57+aai1qtVWT36gbWXBGawYD3SN4E23840TsqIf3hJqb6xsmkHKBFmnOT6xXMz0Gq2pnvbMzN57L8zIfzRUPWq5xBv7xY7dZ29pm2rIesNspNU3vMpauWN8r+Dojg8RWn/ACYHRHI1TCUDQd1f+md1KggBXOdY333zuc3RYdo5zxHuLziemQ/6kf3K/c86cMfGl2c7TumdtnjtHOe5w7RznCYLJ7sqsAtmV2HvKDan1ri+qZwoFCA1rlQ2og6iLjZNvh43W4o3R1wMkjzCyV+GPE+sy5yyjTaJTLwYlAMkHMptLWWxK9JPNIZFMWarKmTaj1XdbWODakLm3vl7j4W3wMnVLNqGvC06Y1/tLa/w1TMxFcnUNm/9JE1C3ujUJHxdeVc0brTycU3wWYagwfOOzRKu3eNszJjqN0wf56w17aVb/H9JrtlP0Ofro20oqJaYiZWo7qg5H9Jm0K6uLg3EjbKPLQtMqiWPT7JXJTsgRESQIklUmWpTtIboJHlNLa57V6p8p9JOQq9U+U+kzbssRwvUXyL9olsqwvUXyL9olsgkREQBERAEREA5fp51KQ/tDyC/7iafJmGUozEM1iBmoNYFr557tVv0m46edSkf7Rh8Cv8AsJocnOgN2zrjWCrZtiAfynfbXunqYL8FUQzLp9o2j/lp12D/AA08g9JybVc4s2oFmJsNlyb6u4TrMH+GnkHpM9T0jOPZdNJ0uxr4fDmtTClg6g5wJFmNtxG+03c1vSTB6bC1qY2mmSvmT3l+qic2NQc1vVqzSMnF2jlOh/SerVxJp1mFqi2UAWCstyLeIztvYJb0yP8A1I/uV+55wuDxLU3Squ1HDjxU3tPtlB0qKtQAEMoYGw2EXHrPR1MI6ealFcVVEybu2fP8NabPDTsNGvCOQmk6aZUGEwdWqB7xXRpYDU9T3Va+4Db8Jh8VudUZtWWJlnDUKRNatTTN1sCwztez3B7xJ3WEzcj5Vo4qmK1B89LkXsQQRtBUi4P6z4FhMi4uuhrU6NSqoOaWAzjcbhvb4XnlbJmLoDStSr0hx5jpbsu2q0ylCDb83JqsTSP0PiK6oM5jYbzMZMrUDsqA8/0nM5Dx1THZLUi9SqCKb3sCWpuDck6jdc0/GTwuSsQNtMg9t1/WMeGLtykUfB11OoGFwbiafpblg4XDl1/EY5ib9Z1lrdwB+Npscn0ytNVYWIvq+Jnzv+UTKOkxApA+7SW377WLfTNHwMvpcKyZtvohHk3nRXpI2Kq6FqYUimXLKxtqKjUpGrWw3zsFUDZOF/kxwf41c91Nfub/ACTu5lqcOLFlaxqjTJllLhsCcBgsmM9OtiAyhab2IJsTc7uY8Z34nzrJ+NzGqIwz6bmzpe17MSrKdzA7Jrpt1S2+xRG70AIuAAbXuLC9hfXbUfdBIIt1SCLzeZG/DHmM0Nevh81BQFQEAhi529moG29tlts3uRfwh5jJzXs5KeptEa89KiV0zrls4HwXRDRiehB2SURbAiIkEiQq9U+U+knIVeqfKfSARwvUXyL9olsqwvUXyL9olsARKqlcDZrmO1QnfLqDZVyMwsO0QGHaJgxLeGRuM+eEzESqRLdKDKuDRO4wcsZNXEBQzMua1xa3ZbfNcnRekv8AWVB8v8RN/Bmiyziqix9TVUciUQLguf3vpsmyo2zQBsAtylT0iOre0wsdjxQpvWY6lUmx3ncviTqnM9Rkc1GS+/Y6Vp4yi5Rf37m1iaPIPSihirKDmVLfhttPbmHY3r3TeTpnCUHUlTOY+K5bwehxFWluWoQPKda/+pE7roFlymaK4Z3AqKxCBjbOUm4zSdRIuRbbqkumXRVsQ2no20mbZlJtngbCDsDbteo6tltfzvFYZ6bFKilGG1WFjPaWzV4lFvn9S3Z9ymr6T5N9pwtahYEtSOZnGwDjXTN91mAM4HIXTKvQslT+mp9jH3wPyvv8D9J9ByRluhilvSe5t7yHU48V7O8XE8vNpcmHn0+ZFUzQZIyfXoUMLRWtRQAZrA0WqZ7G7sUcOubcZ2sqf4TOxyVajPRDUcxqVRSjKxc6ih94HNtcjcdRm2rKRqFu64uJDDqdlhckk6yfqe608SUnv57PVVbbXRgdCMlNhcFSoMyswzmJW+b77ltROs6iNZm+mNjMZSoJnVHVFHadvcBtJ7hOJy10+Y3TCrmj/wAjjX+6mwfG/hPZw4Mubpf59Dyny3R2WVsqUsOhqVGA1EqpOtiBqVRtM+MV6zOzVGN2ZizHvJuZ7isS9Ri9RmdjtZjc/Xd3ToujfRGtXZXqqUo3BOdqZxwqu2x7Tu2Xnr4cUNLByk/v2JXB3XRTA6HCUkIsSue3mf3iD4XA+E28TmukvS6lhr06dqlXeL+6nnI2nuHxtPHUZ5pulbZXs6Oo9heY4p0gLlEv3KP0nLdFOkhxJ0VU3rXYrZbArttq1LbZr7tpnWU6HbynLmjnx5XCq/L6nUoYlBOT5++BSpIRfMUfuj9JcBbZPYmiuuWcrabtCXyiXLKyJR7ERKkiIiAJCr1T5T6SchV6p8p9IBHC9RfIv2iV1qu4TxalqaDtRfQSqaQj6lZMRETQoIiIAld9d5ZKjJRDMqnUv4ycwgbTJSsDt1SriWTLJpOlWQRi6Vgc2otyhOy+9WHYe3dzB3cRCbhJSj2ix8PxeFqUahp1FKOp2bD3EEbuwidb0d6cMlqeKu67BUAu484/aHft8Z2OW8i0cUmZUGsdVx1lPcezuOqfLsvZBrYRrOLoT7tQdU9x4W7j9Z7GPNi1Uds1z99Frs+qnLGGChzXpBSLgmoouPiZp8tZZyXVXMrVEqdmarMw71ZRq5z5bcTJo4Gs/UpVG8qMfQSI/h8IO3J/kKLso4ehpLYaozqb9dc0rbXrOwi19dhslNN1QhlZ84HUynR2Paraz9BI1/6O9M6n2ON4sep43Fz4AbjMfPHaOc74x4ok7nIPSrSsUxVRVAUaNj7pvc5xaoLWNrdgl+X+kqUQpwtRGqZ/vf1gzM03BY/mzdQO6fP88do5xnjtHOcMvwvE83i/89DVZWobKM7GY41m0lUuzHfn3A7lVgbDuvMd6QFje6nfbXqtcFb7Rcar7xrlOeO0c5bQrKLqxGadvcRsYd4ufgSN879u1cGR1mQMrZMw9m0VY1B/WOqNY/lAay8r986en01wJ21GXxpv/AGcAnRjGMoqJSz1YAqyupBB2Ea7/SY9XImKXrYesP8ADYjmBOGemwZHblz9URSOi6S9NXqXpYa6JsNTY7eXgH18Jy2AwVSu4pUlLMd3YN5J3Dvmfkno1ia7hRTZFv7zupVQPj1j3D6T6fkTI1LCpmUxrPWc9Zj3ns7t0jJmxaWO3H399i6MXox0eTCJuaqw99/8q9i+vIDdxE8ec5Tlul2VEREoQJcuyUy4SsiUexESpYREQBIVeqfKfSTkKvVPlPpAMCg11U/kX0EnKsN1F8g9BLZ0GQiIgCIiAJWwlkiwkoFcREsVJK5GwyWmMriRSJss0zSFQ5wIbWDtBGr4ieRFIWVUcLTTqIi+VAPQTT9Lst+z0s1D/SuCF/KN7/p3+E3s+ZdMaFUYmo9QHNY+437ObbUAdmrs7b9s69LjWTJ5i0VbPo/8mlRXwCCwutSorG2055YE99mWdTox2DlPn/8AJDirpiKPC6VB++pU/YOc+hTztdHbqJr3v/fJuR0Y7ByjRjsHKRruVVmVc4hSQt7XIGpbnZea7o7lGvXpl6+HOHYOQFLXuLA52wEayR8JzqLcXL5A2ejHYOU8ZVAJIFgLnVJzVdK8VosHiH2EUGA8WGav1IiEXKSj8wfO+g/SQCq1B7CnVqM1PcEd2JzO4G+rv8Z9CnwzC4d6jBKaszbgoJPjq2eM+2YBXFKmKhu4pqHPawUZx53ns/iGKMZKUfX0/UzkXxETzioiIgCIiAeqJdK6Y3yyVZZCIiVJEREASFXqnyn0k5Cr1T5T6QDXYbqL5B6CWyrDdRfIPQS2dBkIiIAiIgCIiARZZWxttlrnUbC+rZNbVWo20HwtqmkI2VZKri9y85V7Q/b9BPPZ34Tyj2d+E8pulBFeT32h+36CPaH7foJ57O/CeUezvwnlJ8pHJ77Q/b9BI1ahYFWswO0EAg+IInvs78J5R7O/CeUeUckuiGTaVHEM1MFc+mQVv7twwYEDdv5ztJxQouNYBElm1fz8zOfPh8WW7caxyNLk7OJxmbV/PzMZtX8/MzH4P+4t4vsdnNJ0ww61cOaT3zXdb2Nr5rZ9r+KialadY7A/Mw2GqnarnxvLY9OoTUt3RDyNrhGLgVFFcykAg7lGvvJtcnxmT7bU4voP0nnsdTgblHsdTgblOtuDdujLzHvttTi+g/SPbanF9B+k89jqcDco9jqcDco/p+w8x77bU4voP0llLKDg6/eHLkRKvY6nA3KPY6nA3KQ1jfyHmNvQrq4uD8N4loE0iYWqDcKwPhNxgGcg562Pr8JzZIKPKZrF32ZIE9iJzGgiIgCIiAJCr1T5T6SchV6p8p9IBrsN1F8g9BLZVhuovkHoJbOgyEREAREQBERAEREAREQBERAEREAREQBERALsLtPhMmY2F2nwmTMp9l49CIiULCIiAIiIAiIgCIiAIiIAiIgCQq9U+U+knIVeqfKfSAa7DdRfIPQS2InQZCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgF+FG2ZERMZdmi6EREqSIiIAiIgCIiAIiIAiIgCIiAJCr1T5T6REA//2Q==" 
              alt="Logo" 
              className="logo-img"
            />
            <h2>Welcome Back</h2>
            <p>Sign in to continue your productivity journey</p>
          </div>
          
          {error && (
            <div className="error-message animate-shake">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-container">
                
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  className="input-field"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-container">
                
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="input-field"
                />
              </div>
            </div>
            
            <button 
              disabled={loading} 
              type="submit" 
              className={`login-btn ${loading ? 'loading' : ''}`}
            >
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  Signing In...
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>
          
          <div className="login-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;