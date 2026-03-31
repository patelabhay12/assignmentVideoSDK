import { useEffect, useState } from "react";
import "./styles.css";
import json from "./data.json";

const ListStructure = ({ list, AddNewFileOrFolder, DeleteNodeFromTree }) => {
  const [isExpanded, setIsExpanded] = useState({});
  const [isSelectedFile, setIsSelectedFile] = useState(null);

  const handleSelection = (node) => {
    setIsExpanded((prev) => ({
      ...prev,
      [node.name]: !prev[node.name],
    }));
    setIsSelectedFile(node.id);
  };
  return (
    <div className="container">
      {list.map((node) => {
        return (
          <div key={node.id}>
            <div className="main-body">
              {node.type === "folder" && (
                <span className="">{isExpanded?.[node.name] ? "▼" : "■"}</span>
              )}
              <span
                className={`${
                  isSelectedFile === node.id && node.type !== "folder"
                    ? "dynamiSelect"
                    : ""
                }`}
                onClick={() => handleSelection(node)}
              >
                {node.name}
              </span>

              {node.type === "folder" && (
                <span onClick={() => AddNewFileOrFolder(node.id)}>
                  <img
                    className="icon"
                    src="data:image/png;base64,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"
                    alt="folder icon"
                  />
                </span>
              )}

              <span onClick={() => DeleteNodeFromTree(node.id)}>
                <img
                  className="icon"
                  src="data:image/png;base64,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"
                  alt="delete icon"
                />
              </span>
            </div>

            {isExpanded?.[node.name] && node.children && (
              <ListStructure
                list={node.children}
                AddNewFileOrFolder={AddNewFileOrFolder}
                DeleteNodeFromTree={DeleteNodeFromTree}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default function App() {
  const [data, setData] = useState(json);

  const AddNewFileOrFolder = (parentId) => {
    const fileOrFolderName = prompt("Enter file or folder Name");
    const typeOfFF = prompt("Enter type as file or folder");
    const Uniqqqq = Date.now();
    const UpdatedNodes = (list) => {
      return list.map((node) => {
        if (node.id === parentId) {
          return {
            ...node,
            children: [
              ...node.children,
              {
                id: Uniqqqq,
                name: fileOrFolderName,
                type: typeOfFF,
                children: [],
              },
            ],
          };
        } else if (node.children) {
          return {
            ...node,
            children: UpdatedNodes(node.children),
          };
        }
        return node;
      });
    };
    setData((prevState) => UpdatedNodes(prevState));
  };

  const DeleteNodeFromTree = (nodeIdToDelete) => {
    console.log("Track Here I Am", nodeIdToDelete);
    const UpdatedNodeTree = (list) => {
      return list
        .filter((node) => node.id !== nodeIdToDelete)
        .map((filteredList) => {
          if (filteredList.children) {
            return {
              ...filteredList,
              children: UpdatedNodeTree(filteredList.children),
            };
          }
          return filteredList;
        });
    };

    setData((prevState) => UpdatedNodeTree(prevState));
  };

  useEffect(() => {
    console.log("To Track the re-renderig of the component", data);
  }, [data]);
  return (
    <div>
      <ListStructure
        list={data}
        AddNewFileOrFolder={AddNewFileOrFolder}
        DeleteNodeFromTree={DeleteNodeFromTree}
      />
    </div>
  );
}
