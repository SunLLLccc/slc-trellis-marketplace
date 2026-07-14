# Java 11 job skeleton

```java
public final class StreamingJob {
  public static void main(String[] args) throws Exception {
    StreamExecutionEnvironment env = StreamExecutionEnvironment.getExecutionEnvironment();
    env.enableCheckpointing(60_000L);

    DataStream<Event> events = Sources.events(env)
        .assignTimestampsAndWatermarks(Watermarks.forEvents());

    events
        .keyBy(Event::businessKey)
        .process(new EvaluateEvent())
        .uid("evaluate-event-v1")
        .sinkTo(Sinks.results())
        .uid("result-sink-v1");

    env.execute("streaming-job");
  }
}
```

The example uses Java 11-compatible language features. Connector, checkpoint storage, restart, state backend, and secret configuration remain environment-specific.
