import { Briefcase, CheckCircle, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CAREER_BLOCKS } from "@/data";

interface BlockExplorerProps {
  suggestedBlocks: string[];
}

export function BlockExplorer({ suggestedBlocks }: BlockExplorerProps) {
  const defaultTab = suggestedBlocks[0] || "A";

  return (
    <section>
      <p className="lab-kicker">Tra cứu khối thi</p>
      <h2 className="lab-heading">Danh mục khối & tổ hợp xét tuyển</h2>
      <p className="lab-lead mb-5">
        Duyệt tổ hợp và ngành nghề theo từng khối. Khối đề xuất từ bài tự đánh
        giá được đánh dấu.
      </p>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1.5 mb-5 w-full bg-lab-soft border border-lab-border p-1.5 rounded-lg justify-start">
          {CAREER_BLOCKS.map((block) => {
            const isSuggested = suggestedBlocks.includes(block.id);
            return (
              <TabsTrigger
                key={block.id}
                value={block.id}
                className={`relative rounded-md px-2.5 py-1.5 text-sm text-lab-muted data-[state=active]:bg-lab-primary data-[state=active]:text-white ${
                  isSuggested ? "ring-1 ring-lab-primary/40" : ""
                }`}
              >
                {block.name.replace("Khối ", "")}
                {isSuggested && (
                  <CheckCircle className="w-3.5 h-3.5 absolute -top-1.5 -right-1.5 text-lab-primary bg-lab-surface rounded-full" />
                )}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {CAREER_BLOCKS.map((block) => {
          const isSuggested = suggestedBlocks.includes(block.id);
          return (
            <TabsContent key={block.id} value={block.id} className="space-y-4">
              {isSuggested && (
                <div className="rounded-lg border border-lab-primary/30 bg-lab-primary/5 px-3 py-2.5 text-lab-primary text-sm font-medium flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Khối được đề xuất từ kết quả tự đánh giá
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <Badge className="text-sm py-1 px-2.5 bg-lab-secondary text-white border-0">
                  {block.name}
                </Badge>
                <h3 className="font-display text-xl font-semibold text-lab-text">
                  {block.type}
                </h3>
              </div>

              <div className="lab-card">
                <h4 className="font-semibold text-lab-primary text-sm mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Các tổ hợp môn phổ biến
                </h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {block.combinations.map((combo) => (
                    <div
                      key={combo}
                      className="rounded-md border border-lab-border bg-lab-soft px-2.5 py-2 text-sm text-lab-text"
                    >
                      {combo}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lab-card">
                <h4 className="font-semibold text-lab-secondary text-sm mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Ngành nghề & nhóm ngành
                </h4>
                <div className="space-y-2">
                  {block.careers.map((career) => (
                    <div
                      key={career}
                      className="rounded-md border border-lab-border bg-lab-soft px-3 py-2.5 text-sm text-lab-muted leading-relaxed"
                    >
                      {career}
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
}
