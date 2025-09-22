import "./storageItem.css";
import ProgressBar from "../../components/common/ProgressBar";

export interface StorageItemProps {
  storage?: number;
  isFull: boolean;
};

const capacity: number = 1440;
const unit: string = "kB";

export const StorageItem = ({ storage, isFull }: StorageItemProps) => {

  return (
    <div className="storage-item-container">
      <div className="storage-item-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="none"><path fill="#304C6E" d="M50 5.355V47a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3h41.645L50 5.355Z"/><path fill="#F8F8F8" d="M5 21h39v29H5z"/><path fill="#D9D9D9" d="M39 16a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V0h29v16ZM28 2v15h6V2h-6Z"/><path stroke="#000" d="M12 25.5h25M12 29.5h25M12 41.5h25M12 45.5h25M12 33.5h25M12 37.5h25"/></svg>
      </div>
      <div className="storage-item-content">
        <p style={{ fontWeight: "bold" }}>디스크</p>
        <ProgressBar
          value={isFull ? 100 : ((storage ?? 0) / capacity) * 100}
        />
        {isFull ?
          <p>모두 채워짐</p> :
            <p>{(storage ?? 0).toFixed(2)} {unit} / 1440 kB</p>}
      </div>
    </div>
  );
};