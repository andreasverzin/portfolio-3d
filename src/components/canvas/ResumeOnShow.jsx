import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

// A canvas paused with frameloop="never" does not start drawing again on its
// own when it is switched back on, so ask for a frame when it comes into view.
const ResumeOnShow = ({ visible }) => {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (visible) invalidate();
  }, [visible, invalidate]);

  return null;
};

export default ResumeOnShow;
