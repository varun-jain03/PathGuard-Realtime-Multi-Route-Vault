import { useEffect, useState } from "react";
import { ref, push, onValue, remove } from "firebase/database";
import { db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";

const ProjectPage = () => {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [loading, setLoading] = useState(false);

  const projectsRef = user ? ref(db, `projects/${user.uid}`) : null;

  useEffect(() => {
    if (!projectsRef) return;

    const unsubscribe = onValue(projectsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();

        const projectArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setProjects(projectArray);
      } else {
        setProjects([]);
      }
    });

    return () => unsubscribe();
  }, [user]);

  const handleAddProject = async () => {
    if (!projectName.trim()) return;

    setLoading(true);

    await push(projectsRef, {
      name: projectName,
      createdAt: Date.now(),
    });

    setProjectName("");
    setLoading(false);
  };

  const handleDeleteProject = async (projectId) => {
    const projectRef = ref(db, `projects/${user.uid}/${projectId}`);
    await remove(projectRef);
  };

  return (
    <div className="projects-container">
      <h2 className="projects-heading">Your Projects</h2>

      <div className="projects-input-box">
        <input
          type="text"
          placeholder="Enter project name"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />

        <button onClick={handleAddProject} disabled={loading}>Add Project</button>
      </div>

      {projects.length === 0 ? (
        <p className="empty-text">No projects yet</p>
      ) : (
        <ul className="projects-list">
          {projects.map((project) => (
            <li key={project.id}>
              <span>{project.name}</span>
              <button onClick={() => handleDeleteProject(project.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProjectPage;
