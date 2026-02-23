import React from "react";
import "./SocialIcons.styles.scss";
import googleImg from "../../assets/images/icons/signup-google.png";
import gitImg from "../../assets/images/icons/signup-git.png";
import linkedinImg from "../../assets/images/icons/signup-linkdin.png";

const SocialIcons = ({ role, tenantID, userType, connectionCode }) => {
  const linkClick = () => {
    signin({ idp: 'LinkedIn' });
  };

  const gClick = () => {
    signin({ idp: 'Google' });
  };

  const gitClick = () => {
    // signin('LinkedIn');
  };

  const signin = async ({ idp }) => {
    if (connectionCode) {
      localStorage.setItem("invitation_code", connectionCode);
    }
    if (userType) {
      localStorage.setItem("user_type", userType);
    }
    if (tenantID) {
      localStorage.setItem("tenant_id", tenantID);
    }
    if (role) {
      localStorage.setItem("role", role);
    }
    const cognitoDomain = process.env.REACT_APP_DOMAIN;
    const clientId = process.env.REACT_APP_CLIENT_ID;
    const scope = process.env.REACT_APP_SCOPE;
    const redirectUri = `${window.location.origin}/social-redirect`;

    const codeVerifier = generateCodeVerifier(128);
    localStorage.setItem("code_verifier", codeVerifier); // Save for later token exchange
    const codeChallenge = await generateCodeChallenge(codeVerifier);

    // Step 2: Redirect to the authorization endpoint
    const authUrl = `${cognitoDomain}/oauth2/authorize?` +
      `response_type=code` +
      `&client_id=${clientId}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&scope=${scope}` +
      `&identity_provider=${idp}` +
      `&code_challenge=${codeChallenge}` +
      `&code_challenge_method=S256`;

    window.location.href = authUrl;

  };

  function generateCodeVerifier(length = 128) {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const randomArray = new Uint8Array(length);
    window.crypto.getRandomValues(randomArray);

    // Generate a random string
    return Array.from(randomArray)
      .map((x) => characters[x % characters.length])
      .join("");
  }

  async function generateCodeChallenge(codeVerifier) {
    const encoder = new TextEncoder();
    const data = encoder.encode(codeVerifier);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    // Convert the hash to Base64 URL-safe encoding
    const base64String = btoa(String.fromCharCode(...new Uint8Array(hashBuffer)))
      .replace(/\+/g, "-") // Replace '+' with '-'
      .replace(/\//g, "_") // Replace '/' with '_'
      .replace(/=+$/, ""); // Remove padding '='

    return base64String;
  }

  return (
    <div>
      <div className="sign-in-with">
        <h6>or sign in with</h6>
      </div>

      <div className="social-icons d-flex justify-content-around">
        <button className="icons" onClick={linkClick}>
          <img src={linkedinImg} />
        </button>
        <button className="icons" onClick={gClick}>
          <img src={googleImg} />
        </button>
        {/* <button className="icons" onClick={gitClick}>
          <img src={gitImg} />
        </button> */}
      </div>
    </div>
  );
};

export default SocialIcons;
