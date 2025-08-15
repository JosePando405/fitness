import useMutation from '../api/useMutation'; 
export default function Form() {
    
    const {
        mutate: add,
       
        error,
    } = useMutation("POST", "/activities", ["activities"]);
      
    const addActivities = async (formData) => {
      const obj = {
        name: formData.get("name"),
        description: formData.get("description"),
      };
      await add(obj); // wait so invalidateTags runs before we return
    };
    return (
        <form action={addActivities}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
          </div>
          <div className="form-group">
            <label>description</label>
            <input
              type="text"
              name="description"
              className="form-control"
              id="exampleInputPassword1"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
            {error && <output>{error}</output>}
        </form>
      );
    }