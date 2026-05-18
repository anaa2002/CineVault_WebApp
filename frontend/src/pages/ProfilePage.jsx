import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";

function ProfilePage() {
  const { user, deleteProfile } = useAuth();
  const navigate = useNavigate();

  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [error, setError] = useState("");

  async function handleDeleteAccount() {
    try {
      setError("");
      await deleteProfile();
      navigate("/signup", { replace: true });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete account.");
    }
  }

  return (
    <main className="profile-page">
      <Navbar />

      <section className="profile-content">
        <h1>Profile</h1>

        <div className="profile-card">
          <p>
            <strong>Username:</strong> {user?.username}
          </p>

          <p>
            <strong>Email:</strong> {user?.email}
          </p>
        </div>

        <div className="danger-zone">
          <h2>Danger Zone</h2>
          <p>
            Deleting your account will permanently remove your profile and saved
            movie list.
          </p>

          {!isConfirmingDelete ? (
            <button
              className="danger-button"
              onClick={() => setIsConfirmingDelete(true)}
            >
              Delete Account
            </button>
          ) : (
            <div className="confirm-delete-box">
              <p>Are you sure? This cannot be undone.</p>

              <div className="confirm-actions">
                <button className="danger-button" onClick={handleDeleteAccount}>
                  Yes, delete my account
                </button>

                <button
                  className="cancel-button"
                  onClick={() => setIsConfirmingDelete(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {error && <p className="profile-error">{error}</p>}
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default ProfilePage;
