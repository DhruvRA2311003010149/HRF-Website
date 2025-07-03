import React from 'react';

const NewsletterForm = () => {
  return (
    <div style={{ textAlign: 'center', backgroundColor: '#FF7F81', padding: '2rem' }}>
      <div
        style={{
          maxWidth: '540px',
          margin: '0 auto',
          backgroundColor: 'white',
          border: '1px solid #C0CCD9',
          borderRadius: '8px',
          padding: '20px',
        }}
      >
        <h2 style={{ textAlign: 'left', fontFamily: 'Helvetica, sans-serif', color: '#3C4858' }}>
          Newsletter
        </h2>
        <p style={{ textAlign: 'left', fontFamily: 'Helvetica, sans-serif', color: '#3C4858' }}>
          Subscribe to our newsletter and stay updated.
        </p>

        <form
          method="POST"
          action="https://cf67a932.sibforms.com/serve/MUIFANJvlnW0bw8VpsZeo15ICiaLXqGOM6Q-ElcSMsE7ZqSD3LmEcWccai-bF2JPL9wLTgyk0inT0AgYkNzeJg3eon0dYMM7vRtYqrNoY4LgcrDt5IRVbyTvT9YuCm3nVY7bgnvO_yx8XtMdMYIN4s_Og0gi0cAOquSSxfdgDZuT_Sw2luAujnM8PYkkwwEKEy2Lvn2nDqlIZXZT"
          target="_blank"
        >
          <label
            htmlFor="EMAIL"
            style={{
              display: 'block',
              textAlign: 'left',
              fontWeight: 700,
              fontSize: '16px',
              fontFamily: 'Helvetica, sans-serif',
              color: '#3C4858',
              marginBottom: '8px',
            }}
          >
            Enter your email address to subscribe
          </label>
          <input
            type="email"
            name="EMAIL"
            id="EMAIL"
            required
            placeholder="EMAIL"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #ccc',
              marginBottom: '10px',
            }}
          />
          <p style={{ fontSize: '12px', textAlign: 'left', color: '#8390A4' }}>
            Provide your email address to subscribe. For e.g abc@xyz.com
          </p>

          <button
            type="submit"
            style={{
              marginTop: '10px',
              padding: '12px 24px',
              backgroundColor: '#ff347f',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            SUBSCRIBE
          </button>

          {/* Hidden field to prevent bot signups */}
          <input type="text" name="email_address_check" className="hidden" style={{ display: 'none' }} />
          <input type="hidden" name="locale" value="en" />
        </form>
      </div>
    </div>
  );
};

export default NewsletterForm;
