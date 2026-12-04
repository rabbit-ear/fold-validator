import { type FOLD } from "rabbit-ear/types.js";
import { FrameStyle } from "./types.ts";
import { getFrameClass } from "rabbit-ear/fold/spec.js";
import { countFrames, flattenFrame } from "rabbit-ear/fold/frames.js";
import { boundingBox } from "rabbit-ear/graph/boundary/box.js";
import { getStrokeWidth } from "rabbit-ear/convert/general/svg.js";

export class FOLDFile {
  file_string: string = $state("");

  fold: FOLD | undefined = $derived.by(() => {
    try {
      return !this.file_string ? undefined : JSON.parse(this.file_string);
    } catch (err) {
      return undefined;
    }
  });

  frame_number: number = $state(0);

  frame_count: number = $derived.by(() => {
    try {
      return countFrames(this.fold);
    } catch (error) {
      return 0;
    }
  });

  frame: FOLD = $derived.by(() => {
    try {
      return flattenFrame(this.fold, this.frame_number);
    } catch (error) {
      return {};
    }
  });

  frame_style: FrameStyle = $derived.by(() => {
    try {
      const frameClass = getFrameClass(this.frame);
      if (frameClass === "creasePattern") { return FrameStyle.creasePattern; }
      if (frameClass === "foldedForm") { return FrameStyle.foldedForm; }
      if (frameClass === "abstract") { return FrameStyle.abstract; }
      return FrameStyle.creasePattern;
    } catch (error) {
      return FrameStyle.creasePattern;
    }
  });

  frame_has_orders: boolean = $derived.by(() => {
    try {
      return (this.frame ?? {}).faceOrders != null;
    } catch (error) {
      return false;
    }
  });

  frame_bounds: { span: number[], min: number[], max: number[] } = $derived.by(() => {
		const bounds = boundingBox(this.frame || {});
    return bounds || {
      span: [0, 0],
      min: [0, 0],
      max: [0, 0],
    };
  });

  frame_stroke_width: number = $derived(this.bounds && this.bounds.span
    ? getStrokeWidth(this.frame || {}, Math.max(...this.bounds.span))
    : getStrokeWidth(this.frame || {}));

  frame_layer_nudge: number = $derived(Math.max(...this.frame_bounds.span) * 1e-4);
}

